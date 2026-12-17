const STORAGE_INVENTARIO = "fitocosmetica_inv_sino_v1";
const STORAGE_VIGENCIA = "fitocosmetica_clave_vigente_v1";
const STORAGE_EXPIRA_EN = "fitocosmetica_expira_en_v1";
const NUMERO_WHATSAPP = ""; // Ejemplo sin '+': "584120000000"
const URL_CALCULADORA = "https://misaelfuenmayor2021-coder.github.io/Barrainteractivadeperfumes/";

let categoriaActiva = "Todas";
let seleccionIds = new Set();

function obtenerInventario() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_INVENTARIO)) || {};
  } catch (e) {
    return {};
  }
}

function resolverFotoFragancia(item) {
  if (typeof obtenerFotoFraganciaActiva === "function") {
    return obtenerFotoFraganciaActiva(item);
  }
  if (typeof obtenerRutaFotoLote === "function") {
    return obtenerRutaFotoLote(item);
  }
  const idPad = String(item.id).padStart(3, "0");
  const num = Number(item.id);
  const lote = num <= 150 ? "lote-1" : num <= 300 ? "lote-2" : num <= 450 ? "lote-3" : "lote-4";
  return `img/${lote}/${idPad}.jpg`;
}

function crearImagenRespaldoSvg(titulo) {
  const seguro = String(titulo || "Fragancia").replace(/[<>&"]/g, "").slice(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#eef4f2"/>
    <rect x="165" y="55" width="70" height="26" rx="6" fill="#1b4d3e"/>
    <rect x="135" y="81" width="130" height="145" rx="18" fill="#ffffff" stroke="#b8cfc7" stroke-width="3"/>
    <text x="200" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#1b4d3e">Foto referencial</text>
    <text x="200" y="172" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#526961">${seguro}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function evaluarEstadoEnlace() {
  const params = new URLSearchParams(window.location.search);
  const tokenUrl = params.get("v");
  const expParam = Number(params.get("exp"));

  const tokenVigente = localStorage.getItem(STORAGE_VIGENCIA);
  const expStorage = Number(localStorage.getItem(STORAGE_EXPIRA_EN));

  const expiraTimestamp = Number.isFinite(expParam) && expParam > 0
    ? expParam
    : (Number.isFinite(expStorage) && expStorage > 0 ? expStorage : 0);

  const ahora = Date.now();
  const vencidoPorTiempo = expiraTimestamp > 0 && ahora > expiraTimestamp;
  const coincideClave = Boolean(tokenUrl && tokenVigente && tokenUrl === tokenVigente);

  if (!tokenUrl || !tokenVigente) {
    return {
      vigente: false,
      motivo: "Este enlace no tiene vigencia activa o ya expiró. Para saber qué fragancias hay disponibles hoy, debes volver a pedirle a tu asesor el catálogo de las fragancias disponibles."
    };
  }

  if (vencidoPorTiempo) {
    return {
      vigente: false,
      motivo: "El tiempo de uso de este enlace ha expirado y ya algunas fragancias pueden haberse agotado en este periodo. Vuelve a pedirle a tu asesor el catálogo de las fragancias disponibles."
    };
  }

  if (!coincideClave) {
    return {
      vigente: false,
      motivo: "Este enlace ya expiró porque corresponde a un turno anterior. Para saber qué fragancias están disponibles ahora, pide a tu asesor el catálogo de las fragancias disponibles."
    };
  }

  return {
    vigente: true,
    expiraTimestamp
  };
}

function formatearRestante(ms) {
  const totalMin = Math.max(1, Math.ceil(ms / 60000));
  if (totalMin < 60) return `Vence en ${totalMin} min`;
  const horas = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  return mins > 0 ? `Vence en ${horas}h ${mins}m` : `Vence en ${horas}h`;
}

function armarUrlWhatsApp(texto) {
  const encoded = encodeURIComponent(texto);
  return NUMERO_WHATSAPP
    ? `https://wa.me/${NUMERO_WHATSAPP}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

function abrirModalFoto(item) {
  const modal = document.getElementById("modal-foto");
  const img = document.getElementById("modal-img");
  const txt = document.getElementById("modal-titulo");
  const sub = document.getElementById("modal-subtitulo");
  const rutaFoto = resolverFotoFragancia(item);

  img.onerror = () => {
    img.onerror = null;
    img.src = crearImagenRespaldoSvg(item.nombre);
  };
  img.src = rutaFoto;
  img.alt = item.nombre;
  txt.textContent = item.nombre;
  sub.textContent = `${item.categoria} · Casa: ${item.casa}`;
  modal.classList.remove("oculto");
}

function cerrarModalFoto() {
  document.getElementById("modal-foto").classList.add("oculto");
}

function actualizarBarraSeleccion() {
  const barra = document.getElementById("barra-seleccion");
  const texto = document.getElementById("texto-seleccionados");
  const btnWs = document.getElementById("btn-enviar-whatsapp");

  if (seleccionIds.size === 0) {
    barra.classList.add("oculto");
    return;
  }

  barra.classList.remove("oculto");
  texto.textContent = `${seleccionIds.size} fragancia(s) seleccionada(s)`;

  const nombres = CATALOGO_FRAGANCIAS
    .filter((f) => seleccionIds.has(f.id))
    .map((f, idx) => `${idx + 1}. ${f.nombre} [${f.categoria}]`)
    .join("\n");

  const mensaje =
    `Hola, esta es la fragancia que quiero / selección de Fitocosmética, Perfumes, Productos y Servicios al 100%:\n` +
    `${nombres}\n\n` +
    `Luego cotizaré frasco e intensidad aquí: ${URL_CALCULADORA}`;

  btnWs.href = armarUrlWhatsApp(mensaje);
}

function renderizarCatalogoCliente() {
  const inventario = obtenerInventario();
  const disponibles = CATALOGO_FRAGANCIAS.filter((f) => inventario[f.id] === "Si");
  const busqueda = document.getElementById("buscador-fragancia").value.trim().toLowerCase();

  const filtrados = disponibles.filter((f) => {
    const matchCat = categoriaActiva === "Todas" || f.categoria === categoriaActiva;
    const matchTxt =
      !busqueda ||
      f.nombre.toLowerCase().includes(busqueda) ||
      f.casa.toLowerCase().includes(busqueda);
    return matchCat && matchTxt;
  });

  const grid = document.getElementById("grid-fragancias");
  const contador = document.getElementById("contador-resultados");
  contador.textContent = `Mostrando ${filtrados.length} fragancia(s) disponible(s) en este enlace vigente (Base: ${CATALOGO_FRAGANCIAS.length} fragancias).`;

  grid.innerHTML = "";
  if (filtrados.length === 0) {
    grid.innerHTML = `
      <div class="estado-vacio">
        <p>No hay fragancias disponibles con ese filtro en este momento.</p>
        <p>Si deseas consultar otra fragancia, pídele a tu asesor el catálogo de las fragancias disponibles por WhatsApp.</p>
      </div>
    `;
    return;
  }

  filtrados.forEach((item) => {
    const estaSel = seleccionIds.has(item.id);
    const rutaFoto = resolverFotoFragancia(item);

    const card = document.createElement("article");
    card.className = "card-fragancia";

    const thumb = document.createElement("div");
    thumb.className = "thumb-box";
    thumb.title = "Toca para ampliar foto referencial";

    const img = document.createElement("img");
    img.src = rutaFoto;
    img.alt = item.nombre;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = crearImagenRespaldoSvg(item.nombre);
    };

    const lupa = document.createElement("span");
    lupa.className = "lupa-badge";
    lupa.textContent = "🔍 Ampliar";

    thumb.appendChild(img);
    thumb.appendChild(lupa);
    thumb.addEventListener("click", () => abrirModalFoto(item));

    const cuerpo = document.createElement("div");
    cuerpo.innerHTML = `
      <span class="badge-cat">${item.categoria}</span>
      <h3 class="titulo-fragancia">${item.nombre}</h3>
      <p class="meta-fragancia">Casa: ${item.casa}</p>
    `;

    const btnSel = document.createElement("button");
    btnSel.type = "button";
    btnSel.className = `btn-seleccionar ${estaSel ? "seleccionado" : ""}`;
    btnSel.textContent = estaSel ? "Fragancia elegida ✓" : "Elegir esta fragancia";
    btnSel.addEventListener("click", () => {
      if (seleccionIds.has(item.id)) {
        seleccionIds.delete(item.id);
      } else {
        seleccionIds.add(item.id);
      }
      actualizarBarraSeleccion();
      renderizarCatalogoCliente();
    });

    card.appendChild(thumb);
    card.appendChild(cuerpo);
    card.appendChild(btnSel);
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const msgGeneralWs = "Hola, quisiera pedirte el catálogo de las fragancias disponibles.";
  document.getElementById("btn-whatsapp-header").href = armarUrlWhatsApp(msgGeneralWs);
  document.getElementById("btn-whatsapp-expirado").href = armarUrlWhatsApp(
    "Hola, el enlace de fragancias expiró. ¿Me compartes el catálogo de las fragancias disponibles?"
  );

  const estadoEnlace = evaluarEstadoEnlace();
  if (!estadoEnlace.vigente) {
    document.getElementById("motivo-expiracion").textContent = estadoEnlace.motivo;
    document.getElementById("vista-expirado").classList.remove("oculto");
    document.getElementById("vista-catalogo").classList.add("oculto");
    return;
  }

  const badgeVigencia = document.getElementById("badge-vigencia-cliente");
  if (badgeVigencia && estadoEnlace.expiraTimestamp) {
    badgeVigencia.textContent = formatearRestante(estadoEnlace.expiraTimestamp - Date.now());
    badgeVigencia.classList.remove("oculto");
  }

  document.getElementById("vista-expirado").classList.add("oculto");
  document.getElementById("vista-catalogo").classList.remove("oculto");
  renderizarCatalogoCliente();

  document.getElementById("buscador-fragancia").addEventListener("input", renderizarCatalogoCliente);

  document.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filtro-btn").forEach((b) => b.classList.remove("activo"));
      btn.classList.add("activo");
      categoriaActiva = btn.dataset.categoria;
      renderizarCatalogoCliente();
    });
  });

  document.getElementById("btn-limpiar-seleccion").addEventListener("click", () => {
    seleccionIds.clear();
    actualizarBarraSeleccion();
    renderizarCatalogoCliente();
  });

  document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModalFoto);
  document.getElementById("btn-modal-cerrar-texto").addEventListener("click", cerrarModalFoto);
  document.getElementById("modal-foto").addEventListener("click", (e) => {
    if (e.target.id === "modal-foto") cerrarModalFoto();
  });
});
