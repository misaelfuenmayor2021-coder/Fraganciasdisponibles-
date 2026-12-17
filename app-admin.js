const STORAGE_INVENTARIO = "fitocosmetica_inv_sino_v1";
const STORAGE_VIGENCIA = "fitocosmetica_clave_vigente_v1";
const STORAGE_EXPIRA_EN = "fitocosmetica_expira_en_v1";

function obtenerInventario() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_INVENTARIO)) || {};
  } catch (e) {
    return {};
  }
}

function guardarInventario(inv) {
  localStorage.setItem(STORAGE_INVENTARIO, JSON.stringify(inv));
}

function crearClaveAleatoria() {
  const ahora = new Date();
  const stamp = `${ahora.getFullYear()}${String(ahora.getMonth() + 1).padStart(2, "0")}${String(ahora.getDate()).padStart(2, "0")}-${String(ahora.getHours()).padStart(2, "0")}${String(ahora.getMinutes()).padStart(2, "0")}`;
  const rnd = Math.random().toString(36).substring(2, 6);
  return `vig-${stamp}-${rnd}`;
}

function obtenerHorasSeleccionadas() {
  const sel = document.getElementById("horas-vigencia");
  const hrs = Number(sel ? sel.value : 24);
  return Number.isFinite(hrs) && hrs > 0 ? hrs : 24;
}

function asegurarVigenciaActiva(horasDefault = 24) {
  let clave = localStorage.getItem(STORAGE_VIGENCIA);
  let expiraEn = Number(localStorage.getItem(STORAGE_EXPIRA_EN));

  if (!clave || !Number.isFinite(expiraEn) || expiraEn <= 0) {
    clave = crearClaveAleatoria();
    expiraEn = Date.now() + horasDefault * 3600 * 1000;
    localStorage.setItem(STORAGE_VIGENCIA, clave);
    localStorage.setItem(STORAGE_EXPIRA_EN, String(expiraEn));
  }
  return { clave, expiraEn };
}

function construirUrlCliente(clave, expiraEn) {
  const base = new URL("index.html", window.location.href);
  base.searchParams.set("v", clave);
  base.searchParams.set("exp", String(expiraEn));
  return base.toString();
}

function formatearFechaHora(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleString("es-VE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function actualizarCajaLink() {
  const inputClave = document.getElementById("clave-vigente");
  const inputLink = document.getElementById("link-generado");
  const infoEstado = document.getElementById("estado-expiracion-admin");

  const { clave, expiraEn } = asegurarVigenciaActiva(obtenerHorasSeleccionadas());
  inputClave.value = clave;
  inputLink.value = construirUrlCliente(clave, expiraEn);

  if (infoEstado) {
    const vigenteAhora = Date.now() <= expiraEn;
    infoEstado.textContent = vigenteAhora
      ? `Estado: Vigente hasta ${formatearFechaHora(expiraEn)}. Al cumplirse ese tiempo, el enlace expirará automáticamente.`
      : `Estado: Expirado desde ${formatearFechaHora(expiraEn)}. Activa una nueva vigencia para emitir un enlace nuevo.`;
  }
}


function procesarArchivoImagen(file, callback) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 640;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => callback(reader.result);
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function rutaConvergenciaItem(item) {
  if (typeof obtenerFotoFraganciaActiva === "function") {
    return obtenerFotoFraganciaActiva(item);
  }
  if (typeof obtenerRutaFotoLote === "function") {
    return obtenerRutaFotoLote(item);
  }
  const idPad = String(item.id).padStart(3, "0");
  const num = Number(item.id);
  const lote = num <= 150 ? "lote-1" : num <= 300 ? "lote-2" : num <= 450 ? "lote-3" : "lote-4";
  return `${idPad}.jpg`;
}

function renderizarAdmin() {
  const textoBusqueda = document.getElementById("admin-buscador").value.trim().toLowerCase();
  const categoriaSel = document.getElementById("admin-categoria").value;
  const inventario = obtenerInventario();
  const contenedor = document.getElementById("lista-admin");
  const resumen = document.getElementById("resumen-inventario");

  const filtrados = CATALOGO_FRAGANCIAS.filter((item) => {
    const coincideCat = categoriaSel === "Todas" || item.categoria === categoriaSel;
    const coincideTxt =
      !textoBusqueda ||
      item.nombre.toLowerCase().includes(textoBusqueda) ||
      item.casa.toLowerCase().includes(textoBusqueda);
    return coincideCat && coincideTxt;
  });

  const totalSi = Object.values(inventario).filter((v) => v === "Si").length;
  resumen.textContent = `Mostrando ${filtrados.length} de ${CATALOGO_FRAGANCIAS.length} fragancias | Marcadas en "Sí": ${totalSi}`;

  contenedor.innerHTML = "";
  filtrados.forEach((item) => {
    const estado = inventario[item.id] === "Si" ? "Si" : "No";
    const fotoRuta = rutaConvergenciaItem(item);

    const row = document.createElement("div");
    row.className = "item-admin";

    const info = document.createElement("div");
    info.className = "item-admin-info";
    info.innerHTML = `
      <span class="badge-cat">${item.categoria}</span>
      <strong>${item.nombre}</strong>
      <p class="meta-fragancia">Casa: ${item.casa} | Stock PDF: ${item.stockPdf} | Ruta lote: ${fotoRuta}</p>
    `;

    const selector = document.createElement("div");
    selector.className = "selector-sino";

    const btnSi = document.createElement("button");
    btnSi.type = "button";
    btnSi.className = `btn-sino ${estado === "Si" ? "activo-si" : ""}`;
    btnSi.textContent = "Sí";
    btnSi.addEventListener("click", () => {
      const actual = obtenerInventario();
      actual[item.id] = "Si";
      guardarInventario(actual);
      renderizarAdmin();
    });

    const btnNo = document.createElement("button");
    btnNo.type = "button";
    btnNo.className = `btn-sino ${estado === "No" ? "activo-no" : ""}`;
    btnNo.textContent = "No";
    btnNo.addEventListener("click", () => {
      const actual = obtenerInventario();
      actual[item.id] = "No";
      guardarInventario(actual);
      renderizarAdmin();
    });

    selector.appendChild(btnSi);
    selector.appendChild(btnNo);
    row.appendChild(info);
    row.appendChild(selector);
    contenedor.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarCajaLink();
  renderizarAdmin();

  document.getElementById("btn-nueva-clave").addEventListener("click", () => {
    document.getElementById("clave-vigente").value = crearClaveAleatoria();
  });

  document.getElementById("btn-guardar-vigencia").addEventListener("click", () => {
    const nuevaClave = document.getElementById("clave-vigente").value.trim() || crearClaveAleatoria();
    const horas = obtenerHorasSeleccionadas();
    const nuevaExpiracion = Date.now() + horas * 3600 * 1000;
    localStorage.setItem(STORAGE_VIGENCIA, nuevaClave);
    localStorage.setItem(STORAGE_EXPIRA_EN, String(nuevaExpiracion));
    actualizarCajaLink();
  });

  document.getElementById("btn-copiar-link").addEventListener("click", () => {
    const linkInput = document.getElementById("link-generado");
    linkInput.select();
    navigator.clipboard?.writeText(linkInput.value);
  });

  document.getElementById("admin-buscador").addEventListener("input", renderizarAdmin);
  document.getElementById("admin-categoria").addEventListener("change", renderizarAdmin);

  document.getElementById("btn-marcar-no-todos").addEventListener("click", () => {
    const limpio = {};
    CATALOGO_FRAGANCIAS.forEach((f) => {
      limpio[f.id] = "No";
    });
    guardarInventario(limpio);
    renderizarAdmin();
  });
});
