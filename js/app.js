// app.js — Funciones compartidas del sistema VotaYa
//
// ════════════════════════════════════════════════════════════════════════
//  HU-01 — Login Votante
//
//  Completa SOLO las funciones marcadas con TODO en este sprint.
//  Son las que login.js necesita directamente, más sus dependencias.
//
//  Funciones a completar:
//    obtenerSesion(), guardarSesion(), obtenerJSON()
//    mostrarAlerta(), ocultarAlerta()
//    esSoloNumeros(), esLongitudDocumentoValida(), permitirSoloNumeros()
//
//  El resto de funciones llega ya completo — pertenece a pantallas futuras.
// ════════════════════════════════════════════════════════════════════════

const BASE_URL = '../datos';

// ── Sesión ────────────────────────────────────────────────────────────────────

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #1 — Leer la sesión guardada                               ║
║                                                                  ║
║  Devolver el objeto guardado en sessionStorage, o null.           ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  1. sessionStorage.getItem('votaya_usuario') → string JSON o null ║
║  2. Si existe (truthy) → JSON.parse(datos)                        ║
║     Si no existe → null                                           ║
║  Pista: usa el operador ternario: condicion ? A : B               ║
╚══════════════════════════════════════════════════════════════════╝
*/
function obtenerSesion() {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #2 — Guardar la sesión                                     ║
║                                                                  ║
║  Guardar el objeto "usuario" en sessionStorage como JSON.         ║
║  Usa sessionStorage.setItem('votaya_usuario',                     ║
║    JSON.stringify(usuario))                                       ║
╚══════════════════════════════════════════════════════════════════╝
*/
function guardarSesion(usuario) {
  /* TU CÓDIGO AQUÍ */
}

function cerrarSesion() {
  sessionStorage.removeItem('votaya_usuario');
  window.location.href = '../index.html';
}

function requiereVotante() {
  const sesion = obtenerSesion();
  if (!sesion || sesion.rol !== 'votante') {
    window.location.href = '../index.html';
  }
  return sesion;
}

function requiereAdmin() {
  const sesion = obtenerSesion();
  if (!sesion || sesion.rol !== 'admin') {
    window.location.href = '../pages/admin-login.html';
  }
  return sesion;
}

// ── Fetch simulado ────────────────────────────────────────────────────────────

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #3 — Obtener datos desde un archivo JSON simulado          ║
║                                                                  ║
║  Recibe el nombre de un archivo (sin extensión), hace fetch a    ║
║  BASE_URL/archivo.json y devuelve los datos. Si falla → null.    ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  1. try: const respuesta = await fetch(`${BASE_URL}/...`)         ║
║     Usa backticks (`) para insertar variables con ${}             ║
║  2. if (!respuesta.ok) throw new Error(...)                       ║
║  3. return await respuesta.json()                                 ║
║  4. catch: console.error(error); return null                      ║
╚══════════════════════════════════════════════════════════════════╝
*/
async function obtenerJSON(archivo) {
  try {
    /* TU CÓDIGO AQUÍ */
  } catch (error) {
    /* TU CÓDIGO AQUÍ */
  }
}

// ── Utilidades ────────────────────────────────────────────────────────────────

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #4 — Validar que un valor contenga solo dígitos            ║
║                                                                  ║
║  Devuelve true si "valor" contiene únicamente números (0-9),     ║
║  false si tiene letras, espacios u otros caracteres.              ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  Usa una expresión regular con el método .test():                 ║
║    /^\d+$/.test(valor)                                            ║
║  - ^ → inicio del string                                          ║
║  - \d → cualquier dígito (0-9)                                    ║
║  - + → uno o más                                                  ║
║  - $ → fin del string                                             ║
╚══════════════════════════════════════════════════════════════════╝
*/
function esSoloNumeros(valor) {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #5 — Filtrar caracteres no numéricos en tiempo real        ║
║                                                                  ║
║  Dependencia interna de esSoloNumeros y usada directamente en    ║
║  login.js. Escucha el evento 'input' del campo y elimina         ║
║  automáticamente cualquier carácter que no sea número.            ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  Agrega un addEventListener('input', ...) al parámetro "input".  ║
║  Dentro del listener, reemplaza el valor del campo:               ║
║    this.value = this.value.replace(/\D/g, '')                     ║
║  - \D → cualquier carácter que NO sea dígito                      ║
║  - /g → reemplaza TODAS las ocurrencias, no solo la primera       ║
╚══════════════════════════════════════════════════════════════════╝
*/
function permitirSoloNumeros(input) {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #6 — Validar longitud del documento                        ║
║                                                                  ║
║  Devuelve true si "documento" tiene entre 6 y 15 caracteres.     ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  Usa documento.length y compara con >= 6 && <= 15.               ║
╚══════════════════════════════════════════════════════════════════╝
*/
function esLongitudDocumentoValida(documento) {
  /* TU CÓDIGO AQUÍ */
}

// Valida formato de correo electrónico — se usará en sprints futuros
function esCorreoValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

// Valida que una fecha (YYYY-MM-DD) sea posterior a hoy — sprints futuros
function esFechaFutura(fechaStr) {
  if (!fechaStr) return false;
  const fecha = new Date(fechaStr + 'T00:00:00');
  if (isNaN(fecha.getTime())) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return fecha > hoy;
}

// Valida que una fecha no sea futura (ej. fecha de nacimiento) — sprints futuros
function esFechaPasadaValida(fechaStr) {
  if (!fechaStr) return false;
  const fecha = new Date(fechaStr + 'T00:00:00');
  if (isNaN(fecha.getTime())) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return fecha <= hoy;
}

// Determina si una encuesta está cerrada por estado o por fecha — sprints futuros
function encuestaEstaCerrada(encuesta) {
  if (encuesta.estado === 'cerrada') return true;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fin = new Date(encuesta.fecha_fin + 'T00:00:00');
  return fin < hoy;
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #7 — Mostrar una alerta en pantalla                        ║
║                                                                  ║
║  Buscar el elemento por id, asignarle clases Tailwind según el   ║
║  tipo, escribir el icono + mensaje, y hacerlo visible.           ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  1. document.getElementById(elementoId) → si !el, return         ║
║  2. Usa "variantes" (ya definido abajo) para las clases de color  ║
║  3. Elige el icono:                                               ║
║       'error' → 'alert-circle'                                    ║
║       'exito' → 'circle-check'                                    ║
║       otro    → 'info-circle'                                     ║
║  4. el.className = `flex items-start gap-2.5 px-4 py-3           ║
║       rounded-md text-[13px] mb-4 border                         ║
║       ${variantes[tipo] || variantes.error}`                      ║
║  5. el.innerHTML = `<i class="ti ti-ICONO                         ║
║       text-base mt-px shrink-0"></i> MENSAJE`                     ║
║                                                                  ║
║  IMPORTANTE: las variantes tienen strings estáticos completos     ║
║  porque Tailwind Play CDN no detecta clases armadas por           ║
║  concatenación de strings en JS.                                  ║
╚══════════════════════════════════════════════════════════════════╝
*/
function mostrarAlerta(elementoId, mensaje, tipo = 'error') {
  const variantes = {
    error:  'bg-error-fondo text-error-texto border-error-borde',
    exito:  'bg-exito-fondo text-exito-texto border-exito-borde',
    info:   'bg-acento-claro text-acento border-acento-borde',
    alerta: 'bg-alerta-fondo text-alerta-texto border-alerta-borde',
  };
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #8 — Ocultar una alerta                                    ║
║                                                                  ║
║  Buscar el elemento por id y, si existe, ocultarlo agregando     ║
║  la clase "hidden" de Tailwind (display:none).                   ║
║                                                                  ║
║  Cómo hacerlo:                                                   ║
║  1. document.getElementById(elementoId)                           ║
║  2. Si existe: el.classList.add('hidden')                         ║
║                                                                  ║
║  Nota: classList.add preserva las demás clases, a diferencia de  ║
║  el.style.display = 'none'. Cuando mostrarAlerta vuelva a        ║
║  ejecutarse, reemplazará el className completo sin conflictos.    ║
╚══════════════════════════════════════════════════════════════════╝
*/
function ocultarAlerta(elementoId) {
  /* TU CÓDIGO AQUÍ */
}

function mostrarCargando(contenedorId, mensaje = 'Cargando...') {
  const el = document.getElementById(contenedorId);
  if (el) el.innerHTML = `<div class="text-center text-texto-muted p-10 text-sm"><i class="ti ti-loader"></i> ${mensaje}</div>`;
}

function mostrarVacio(contenedorId, mensaje = 'No hay datos disponibles.') {
  const el = document.getElementById(contenedorId);
  if (el) el.innerHTML = `<div class="text-center text-texto-muted p-10 text-sm"><i class="ti ti-inbox"></i><br>${mensaje}</div>`;
}

// ── Topbar ────────────────────────────────────────────────────────────────────

function iniciales(nombre, apellido) {
  return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
}

// Muestra foto del candidato o sus iniciales — se usará en sprints futuros
function renderizarAvatar(elemento, nombre, apellido, foto) {
  if (!elemento) return;
  if (foto) {
    elemento.style.backgroundImage    = `url('${foto}')`;
    elemento.style.backgroundSize     = 'cover';
    elemento.style.backgroundPosition = 'center';
    elemento.textContent = '';
  } else {
    elemento.style.backgroundImage = '';
    elemento.textContent = iniciales(nombre, apellido);
  }
}

function renderizarTopbar(esAdmin = false) {
  const sesion = obtenerSesion();
  if (!sesion) return;
  const topbarUsuario = document.getElementById('topbar-usuario');
  const topbarAvatar  = document.getElementById('topbar-avatar');
  if (topbarUsuario) {
    topbarUsuario.textContent = esAdmin ? 'Administrador' : `${sesion.nombre} ${sesion.apellido}`;
  }
  if (topbarAvatar) {
    topbarAvatar.textContent = esAdmin ? 'AD' : iniciales(sesion.nombre, sesion.apellido);
  }
}

// ── Fecha ─────────────────────────────────────────────────────────────────────

function formatearFecha(fechaStr) {
  if (!fechaStr) return '';
  const fecha = new Date(fechaStr);
  return fecha.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
}

function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
  return edad;
}

// ── Foto de candidato ─────────────────────────────────────────────────────────

const TIPOS_FOTO_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const FOTO_MAX_BYTES = 2 * 1024 * 1024;

function esImagenValida(archivo) {
  return TIPOS_FOTO_PERMITIDOS.includes(archivo.type) && archivo.size <= FOTO_MAX_BYTES;
}

// ── Votos (simulado en localStorage) ─────────────────────────────────────────

function obtenerVotosLocales() {
  const datos = localStorage.getItem('votaya_votos');
  return datos ? JSON.parse(datos) : [];
}

function yaVoto(usuarioId, encuestaId) {
  const votos = obtenerVotosLocales();
  return votos.some(v => v.usuario_id === usuarioId && v.encuesta_id === encuestaId);
}

function registrarVotoLocal(usuarioId, encuestaId, opcionId) {
  const votos = obtenerVotosLocales();
  votos.push({
    id: Date.now(),
    usuario_id: usuarioId,
    encuesta_id: encuestaId,
    opcion_id: opcionId,
    fecha_voto: new Date().toISOString()
  });
  localStorage.setItem('votaya_votos', JSON.stringify(votos));
}

function contarVotosPorOpcion(encuestaId, opciones) {
  const votos = obtenerVotosLocales();
  const votosFiltrados = votos.filter(v => v.encuesta_id === encuestaId);
  return opciones.map(op => ({
    ...op,
    votos: votosFiltrados.filter(v => v.opcion_id === op.id).length
  }));
}
