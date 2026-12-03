let map;
let marcadoresCamiones = {};
let indicesRuta = { "camion-04": 0, "camion-05": 0 };
let alertasActivas = {};

// 1. Inicializar la aplicación al cargar
window.addEventListener("DOMContentLoaded", () => {
  // Ocultar Splash Screen después de 1.8 segundos
  setTimeout(() => {
    const splash = document.getElementById("splash-screen");
    splash.classList.add("opacity-0");
    setTimeout(() => splash.classList.add("hidden"), 500);
  }, 1800);

  iniciarMapa();
  renderizarTarjetasCamiones();
  renderizarHorarios();
  renderizarGuia(GUIA_SEPARACION);
  iniciarSimulacionGPS();
});

// 2. Configurar Mapa Leaflet en Pueblo Nuevo, Oaxaca con ajuste automático a calles reales
async function iniciarMapa() {
  map = L.map("map", { zoomControl: false }).setView([CENTRO_PUEBLO_NUEVO[0] - 0.0012, CENTRO_PUEBLO_NUEVO[1]], 15);

  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri &mdash; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(map);

  // Marcador de ubicación del usuario ("Tu casa en Pueblo Nuevo")
  const iconoCasa = L.divIcon({
    html: `<div style="background:#ef4444;color:white;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);font-size:14px;">📍</div>`,
    className: "",
    iconSize: [30, 30]
  });
  L.marker(CENTRO_PUEBLO_NUEVO, { icon: iconoCasa })
    .addTo(map)
    .bindPopup("<b>Agencia Municipal de Pueblo Nuevo</b><br>Punto de referencia");

  // Dibujar rutas pegadas a las calles reales y crear camiones
  for (const camion of CAMIONES) {
    const rutaSobreCalles = await obtenerRutaRealPorCalles(camion.ruta);
    camion.ruta = rutaSobreCalles; // Reemplazar puntos por el trazado exacto sobre calles

    // Línea de ruta sobre el pavimento real
    L.polyline(camion.ruta, {
      color: camion.id === "camion-04" ? "#eab308" : "#2563eb",
      weight: 6,
      opacity: 0.85,
      lineJoin: "round"
    }).addTo(map);

    // Icono personalizado del camión
    const iconoCamion = L.divIcon({
      html: `<div style="background:${camion.color};color:white;padding:4px 10px;border-radius:999px;font-weight:bold;font-size:11px;border:2px solid white;box-shadow:0 3px 8px rgba(0,0,0,0.35);white-space:nowrap;display:inline-block;">🚛 ${camion.unidad}</div>`,
      className: "",
      iconSize: null
    });

    const marker = L.marker(camion.ruta[0], { icon: iconoCamion }).addTo(map);
    marker.on("click", () => abrirDetalle(camion.id));
    marcadoresCamiones[camion.id] = marker;
  }
}

// Función que consulta OSRM para ajustar las coordenadas a las calles reales de Pueblo Nuevo
async function obtenerRutaRealPorCalles(puntos) {
  try {
    // OSRM usa formato longitud,latitud
    const coordsStr = puntos.map((p) => `${p[1]},${p[0]}`).join(";");
    const url = `https://router.project-osrm.org/route/v1/driving/${coordsStr}?overview=full&geometries=geojson`;
    const resp = await fetch(url);
    const data = await resp.json();

    if (data.routes && data.routes.length > 0) {
      // Convertir de vuelta de [lng, lat] a [lat, lng] para Leaflet
      return data.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);
    }
  } catch (error) {
    console.warn("Usando trazado base sin OSRM:", error);
  }
  return puntos;
}

function centrarMapa() {
  map.flyTo(CENTRO_PUEBLO_NUEVO, 16);
}

// 3. Simulación de movimiento en tiempo real
function iniciarSimulacionGPS() {
  setInterval(() => {
    CAMIONES.forEach((camion) => {
      // Avanzar al siguiente punto de la ruta
      indicesRuta[camion.id] = (indicesRuta[camion.id] + 1) % camion.ruta.length;
      const nuevaPos = camion.ruta[indicesRuta[camion.id]];
      marcadoresCamiones[camion.id].setLatLng(nuevaPos);

      // Actualizar minutos restantes dinámicamente
      if (camion.minutos > 1) {
        camion.minutos -= 1;
      } else {
        camion.minutos = 8; // Reiniciar ciclo para demostración
      }

      // Disparar notificación si el usuario activó alerta y faltan <= 3 min
      if (alertasActivas[camion.id] && camion.minutos === 3) {
        mostrarToast(
          `¡${camion.unidad} (${camion.tipo}) está a 3 minutos!`,
          "Prepara tus bolsas separadas y sal a entregarlas."
        );
      }
    });

    renderizarTarjetasCamiones();
  }, 3000); // Se mueve cada 3 segundos para que se note fluido en la demo
}

// 4. Renderizar tarjetas inferiores de camiones (Pantallas 3 y 7)
function renderizarTarjetasCamiones() {
  const contenedor = document.getElementById("lista-camiones");
  contenedor.innerHTML = "";

  CAMIONES.forEach((camion) => {
    const tieneAlerta = !!alertasActivas[camion.id];

    const card = document.createElement("div");
    card.className = "border border-slate-200 rounded-2xl p-3 bg-slate-50/70 flex flex-col gap-2";
    card.innerHTML = `
      <div class="flex justify-between items-center cursor-pointer" onclick="abrirDetalle('${camion.id}')">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${camion.badgeBg}">${camion.tipo}</span>
            <span class="text-xs text-slate-500">${camion.zona}</span>
          </div>
          <p class="font-extrabold text-slate-800 text-sm mt-0.5">${camion.unidad}</p>
        </div>
        <div class="text-right">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-xl">
            Llega en ${camion.minutos} min
          </span>
          <p class="text-[10px] text-slate-400 mt-1">Toca para ver qué recibe ›</p>
        </div>
      </div>

      <button 
        onclick="toggleAlerta('${camion.id}')" 
        class="w-full py-1.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
          tieneAlerta 
            ? "bg-amber-100 text-amber-800 border border-amber-300" 
            : "bg-emerald-600 text-white hover:bg-emerald-700"
        }"
      >
        ${tieneAlerta ? "🔔 Alerta activada (te avisaremos)" : "🔔 Avisarme cuando esté cerca"}
      </button>
    `;
    contenedor.appendChild(card);
  });
}

// 5. Activar/Desactivar alerta de proximidad
function toggleAlerta(idCamion) {
  const camion = CAMIONES.find((c) => c.id === idCamion);
  alertasActivas[idCamion] = !alertasActivas[idCamion];

  if (alertasActivas[idCamion]) {
    mostrarToast(
      `Alerta activada: ${camion.unidad}`,
      `Te notificaremos cuando la unidad de basura ${camion.tipo.toLowerCase()} esté a 3 min.`
    );
  }
  renderizarTarjetasCamiones();
}

function mostrarToast(titulo, mensaje) {
  const toast = document.getElementById("toast-alerta");
  document.getElementById("toast-titulo").textContent = titulo;
  document.getElementById("toast-mensaje").textContent = mensaje;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 4000);
}

// 6. Modal de Detalle de Camión (Pantalla 6 del PDF)
function abrirDetalle(idCamion) {
  const camion = CAMIONES.find((c) => c.id === idCamion);
  if (!camion) return;

  document.getElementById("detalle-badge").textContent = camion.tipo;
  document.getElementById("detalle-badge").className = `text-xs font-bold px-2.5 py-1 rounded-full ${camion.badgeBg}`;
  document.getElementById("detalle-titulo").textContent = `${camion.unidad} — ${camion.zona}`;
  document.getElementById("detalle-tiempo").textContent = `Llega en ${camion.minutos} min`;
  document.getElementById("detalle-si").textContent = camion.siAcepta;
  document.getElementById("detalle-no").textContent = camion.noAcepta;

  const listaBeneficios = document.getElementById("detalle-beneficios");
  listaBeneficios.innerHTML = camion.beneficios
    .map((b) => `<li class="flex items-start gap-1.5"><span class="text-emerald-600 font-bold">•</span><span>${b}</span></li>`)
    .join("");

  const btnModal = document.getElementById("btn-alerta-modal");
  btnModal.onclick = () => {
    toggleAlerta(camion.id);
    cerrarDetalle();
  };

  document.getElementById("modal-detalle").classList.remove("hidden");
}

function cerrarDetalle() {
  document.getElementById("modal-detalle").classList.add("hidden");
}

// 7. Renderizar Horarios y Rutas (Pantalla 4 del PDF)
function renderizarHorarios() {
  const contenedor = document.getElementById("contenedor-horarios");
  contenedor.innerHTML = HORARIOS_RUTAS.map(
    (item) => `
    <div class="bg-white p-3.5 rounded-2xl shadow-sm border-l-4 ${item.colorBorde}">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-lg">${item.icono}</span>
        <h3 class="font-bold text-slate-800 text-sm">${item.categoria}</h3>
      </div>
      <ul class="text-xs text-slate-600 space-y-0.5 pl-7">
        <li><b>Días:</b> ${item.dias}</li>
        <li><b>Horario:</b> ${item.horario}</li>
        <li><b>Unidad:</b> ${item.unidad}</li>
      </ul>
    </div>
  `
  ).join("");
}

// 8. Renderizar Guía de Separación (Pantalla 5 del PDF)
function renderizarGuia(lista) {
  const contenedor = document.getElementById("contenedor-guia");
  contenedor.innerHTML = lista
    .map(
      (g) => `
    <div class="p-3.5 rounded-2xl border ${g.colorCard}">
      <div class="flex items-center gap-2 font-extrabold text-sm mb-1">
        <span class="text-lg">${g.icono}</span>
        <span>${g.titulo}</span>
      </div>
      <p class="text-xs mb-1.5">${g.ejemplos}</p>
      <p class="text-[11px] font-bold opacity-85">*${g.tip}</p>
    </div>
  `
    )
    .join("");
}

function filtrarGuia() {
  const texto = document.getElementById("filtro-residuos").value.toLowerCase();
  const filtrados = GUIA_SEPARACION.filter(
    (g) =>
      g.titulo.toLowerCase().includes(texto) ||
      g.ejemplos.toLowerCase().includes(texto) ||
      g.tip.toLowerCase().includes(texto)
  );
  renderizarGuia(filtrados);
}

// 9. Navegación entre pestañas inferiores
function cambiarVista(vista) {
  document.getElementById("vista-mapa").classList.add("hidden");
  document.getElementById("vista-horarios").classList.add("hidden");
  document.getElementById("vista-guia").classList.add("hidden");

  ["mapa", "horarios", "guia"].forEach((v) => {
    const btn = document.getElementById(`nav-${v}`);
    btn.classList.remove("text-emerald-600", "font-bold");
    btn.classList.add("text-slate-400");
  });

  document.getElementById(`vista-${vista}`).classList.remove("hidden");
  const activo = document.getElementById(`nav-${vista}`);
  activo.classList.remove("text-slate-400");
  activo.classList.add("text-emerald-600", "font-bold");

  // Corregir tamaño del mapa al volver a su pestaña
  if (vista === "mapa" && map) {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

// 10. Buscador interactivo de calles en Pueblo Nuevo
let marcadorBusqueda = null;

function buscarCalles() {
  const input = document.getElementById("buscador-calle");
  const lista = document.getElementById("resultados-calles");
  const btnLimpiar = document.getElementById("btn-limpiar-busqueda");
  const texto = input.value.trim().toLowerCase();

  btnLimpiar.classList.toggle("hidden", texto.length === 0);

  const coincidencias = CALLES_PUEBLO_NUEVO.filter((c) =>
    c.nombre.toLowerCase().includes(texto)
  );

  if (coincidencias.length === 0) {
    lista.innerHTML = `<div class="px-4 py-3 text-xs text-slate-400">No se encontró esa calle en Pueblo Nuevo.</div>`;
    lista.classList.remove("hidden");
    return;
  }

  lista.innerHTML = coincidencias
    .map(
      (c) => `
      <button 
        onclick="irACalle(${c.coords[0]}, ${c.coords[1]}, '${c.nombre}')" 
        class="w-full text-left px-4 py-2.5 text-xs text-slate-700 hover:bg-emerald-50 flex items-center gap-2 transition"
      >
        <span class="text-emerald-600">📍</span>
        <span class="font-medium">${c.nombre}</span>
      </button>
    `
    )
    .join("");

  lista.classList.remove("hidden");
}

function irACalle(lat, lng, nombre) {
  const input = document.getElementById("buscador-calle");
  const lista = document.getElementById("resultados-calles");

  input.value = nombre;
  lista.classList.add("hidden");

  // Quitar marcador anterior si existía
  if (marcadorBusqueda) {
    map.removeLayer(marcadorBusqueda);
  }

  // Crear marcador en la calle seleccionada
  const iconoDestino = L.divIcon({
    html: `<div style="background:#0f172a;color:white;padding:4px 10px;border-radius:999px;font-weight:bold;font-size:11px;border:2px solid #facc15;box-shadow:0 3px 8px rgba(0,0,0,0.35);white-space:nowrap;">📌 ${nombre}</div>`,
    className: "",
    iconSize: null
  });

  marcadorBusqueda = L.marker([lat, lng], { icon: iconoDestino }).addTo(map);

  // Acercar el mapa a la calle seleccionada (ajustando el centro por el panel inferior)
  map.flyTo([lat - 0.0006, lng], 17);
}

function limpiarBusqueda() {
  document.getElementById("buscador-calle").value = "";
  document.getElementById("resultados-calles").classList.add("hidden");
  document.getElementById("btn-limpiar-busqueda").classList.add("hidden");
  if (marcadorBusqueda) {
    map.removeLayer(marcadorBusqueda);
    marcadorBusqueda = null;
  }
  centrarMapa();
}

// Cerrar desplegable si se toca el mapa
document.addEventListener("click", (e) => {
  const buscador = document.getElementById("buscador-calle");
  const lista = document.getElementById("resultados-calles");
  if (buscador && lista && !buscador.contains(e.target) && !lista.contains(e.target)) {
    lista.classList.add("hidden");
  }
});