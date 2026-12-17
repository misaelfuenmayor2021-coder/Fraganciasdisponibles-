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

function crearMiniaturaRespaldoSvg(titulo) {
  const seguro = String(titulo || "Fragancia").replace(/[<>&"]/g, "").slice(0, 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" fill="#eef4f2"/>
    <rect x="48" y="16" width="24" height="10" rx="3" fill="#1b4d3e"/>
    <rect x="38" y="26" width="44" height="54" rx="7" fill="#ffffff" stroke="#b8cfc7" stroke-width="2"/>
    <text x="60" y="98" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#526961">${seguro}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderizarAdmin() {
  const textoBusqueda = document.getElementById("admin-buscador").value.trim().toLowerCase();
  const categoriaSel = document.getElementById("admin-categoria").value;
  const inventario = obtenerInventario();
  const fotosSubidas = obtenerFotosSubidas();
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
  resumen.textContent = `Mostrando ${filtrados.length} de ${CATALOGO_FRAGANCIAS.length} fragancias | Disponibles en "Sí" para el cliente: ${totalSi}`;

  contenedor.innerHTML = "";
  filtrados.forEach((item) => {
    const estado = inventario[item.id] === "Si" ? "Si" : "No";
    const fotoActiva = obtenerFotoFraganciaActiva(item);
    const tieneFotoPersonalizada = Boolean(fotosSubidas[String(item.id)]);

    const row = document.createElement("div");
    row.className = "item-admin";

    const media = document.createElement("div");
    media.className = "item-admin-media";

    const preview = document.createElement("img");
    preview.className = "admin-thumb-preview";
    preview.src = fotoActiva;
    preview.alt = item.nombre;
    preview.onerror = () => {
      preview.onerror = null;
      preview.src = crearMiniaturaRespaldoSvg(item.nombre);
    };

    const info = document.createElement("div");
    info.className = "item-admin-info";
    info.innerHTML = `
      <span class="badge-cat">${item.categoria}</span>
      <strong>#${item.id} — ${item.nombre}</strong>
      <p class="meta-fragancia">Casa: ${item.casa} | Stock PDF: ${item.stockPdf} | ${tieneFotoPersonalizada ? "Foto personalizada activa" : "Foto por defecto"}</p>
    `;

    media.appendChild(preview);
    media.appendChild(info);

    const controles = document.createElement("div");
    controles.className = "controles-item-admin";

    const inputFile = document.createElement("input");
    inputFile.type = "file";
    inputFile.accept = "image/*";
    inputFile.style.display = "none";
    inputFile.addEventListener("change", (ev) => {
      const archivo = ev.target.files && ev.target.files[0];
      if (!archivo) return;
      procesarArchivoImagen(archivo, (dataUrlComprimido) => {
        guardarFotoSubida(item.id, dataUrlComprimido);
        renderizarAdmin();
      });
    });

    const btnSubirFoto = document.createElement("button");
    btnSubirFoto.type = "button";
    btnSubirFoto.className = "btn-subir-foto";
    btnSubirFoto.textContent = "📷 Subir foto";
    btnSubirFoto.addEventListener("click", () => inputFile.click());

    const btnUrlFoto = document.createElement("button");
    btnUrlFoto.type = "button";
    btnUrlFoto.className = "btn-subir-foto";
    btnUrlFoto.textContent = "🔗 URL";
    btnUrlFoto.addEventListener("click", () => {
      const actualUrl = tieneFotoPersonalizada && !fotosSubidas[String(item.id)].startsWith("data:")
        ? fotosSubidas[String(item.id)]
        : "";
      const urlIngresada = window.prompt(`Pega la URL de la foto para: ${item.nombre}`, actualUrl);
      if (urlIngresada === null) return;
      const limpia = urlIngresada.trim();
      if (!limpia) {
        eliminarFotoSubida(item.id);
      } else {
        guardarFotoSubida(item.id, limpia);
      }
      renderizarAdmin();
    });

    if (tieneFotoPersonalizada) {
      const btnQuitarFoto = document.createElement("button");
      btnQuitarFoto.type = "button";
      btnQuitarFoto.className = "btn-quitar-foto";
      btnQuitarFoto.textContent = "Quitar foto";
      btnQuitarFoto.addEventListener("click", () => {
        eliminarFotoSubida(item.id);
        renderizarAdmin();
      });
      controles.appendChild(btnQuitarFoto);
    }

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

    controles.appendChild(inputFile);
    controles.appendChild(btnSubirFoto);
    controles.appendChild(btnUrlFoto);
    controles.appendChild(selector);

    row.appendChild(media);
    row.appendChild(controles);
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
