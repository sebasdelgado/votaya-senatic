// app.js — Funciones compartidas del sistema VotaYa

// TODO: En la fase de backend, reemplazar BASE_URL por la ruta real del servidor PHP
const BASE_URL = '../datos';

// ── Sesión ────────────────────────────────────────────────────────────────────

// TODO: En backend, la sesión se manejará con $_SESSION en PHP
// Por ahora se simula con sessionStorage del navegador

function obtenerSesion() {
  const datos = sessionStorage.getItem('votaya_usuario');
  return datos ? JSON.parse(datos) : null;
}

function guardarSesion(usuario) {
  sessionStorage.setItem('votaya_usuario', JSON.stringify(usuario));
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

// TODO: En backend, estas funciones harán fetch a archivos .php en lugar de .json
// Ejemplo: fetch('../api/encuestas.php') en vez de fetch('../datos/encuestas.json')

async function obtenerJSON(archivo) {
  try {
    const respuesta = await fetch(`${BASE_URL}/${archivo}.json`);
    if (!respuesta.ok) throw new Error(`Error al cargar ${archivo}`);
    return await respuesta.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

// ── Utilidades ────────────────────────────────────────────────────────────────

function iniciales(nombre, apellido) {
  return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
}

// Valida que un valor contenga solo dígitos (usado en documento, número de lista, etc.)
function esSoloNumeros(valor) {
  return /^\d+$/.test(valor);
}

// Filtra en tiempo real los caracteres no numéricos mientras el usuario escribe
function permitirSoloNumeros(input) {
  input.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '');
  });
}

// Valida que un valor tenga formato de correo electrónico (usuario@dominio.tld)
function esCorreoValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

// Valida que una fecha (YYYY-MM-DD) sea posterior a hoy
function esFechaFutura(fechaStr) {
  if (!fechaStr) return false;
  const fecha = new Date(fechaStr + 'T00:00:00');
  if (isNaN(fecha.getTime())) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return fecha > hoy;
}

// Valida que una fecha (YYYY-MM-DD) sea real y no futura (ej: fecha de nacimiento)
function esFechaPasadaValida(fechaStr) {
  if (!fechaStr) return false;
  const fecha = new Date(fechaStr + 'T00:00:00');
  if (isNaN(fecha.getTime())) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return fecha <= hoy;
}

// Valida que el número de documento tenga una longitud razonable (igual criterio que el login)
function esLongitudDocumentoValida(documento) {
  return documento.length >= 6 && documento.length <= 15;
}

// Una encuesta está cerrada si el admin la cerró manualmente o si ya venció su fecha_fin,
// sin depender de un proceso de backend que actualice el campo `estado` automáticamente
function encuestaEstaCerrada(encuesta) {
  if (encuesta.estado === 'cerrada') return true;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fin = new Date(encuesta.fecha_fin + 'T00:00:00');
  return fin < hoy;
}

// ── Foto de candidato ─────────────────────────────────────────────────────────

const TIPOS_FOTO_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const FOTO_MAX_BYTES = 2 * 1024 * 1024; // 2MB

// Valida que el archivo subido sea una imagen de un tipo y tamaño permitidos
function esImagenValida(archivo) {
  return TIPOS_FOTO_PERMITIDOS.includes(archivo.type) && archivo.size <= FOTO_MAX_BYTES;
}

// Muestra la foto del candidato en el elemento avatar, o sus iniciales si no tiene foto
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

function mostrarAlerta(elementoId, mensaje, tipo = 'error') {
  const el = document.getElementById(elementoId);
  if (!el) return;
  // Variantes con strings completos y estáticos: Tailwind no reconoce clases armadas por concatenación
  const variantes = {
    error:  'bg-error-fondo text-error-texto border-error-borde',
    exito:  'bg-exito-fondo text-exito-texto border-exito-borde',
    info:   'bg-acento-claro text-acento border-acento-borde',
    alerta: 'bg-alerta-fondo text-alerta-texto border-alerta-borde',
  };
  const icono = tipo === 'error' ? 'alert-circle' : tipo === 'exito' ? 'circle-check' : 'info-circle';
  el.className = `flex items-start gap-2.5 px-4 py-3 rounded-md text-[13px] mb-4 border ${variantes[tipo] || variantes.error}`;
  el.innerHTML = `<i class="ti ti-${icono} text-base mt-px shrink-0"></i> ${mensaje}`;
}

function ocultarAlerta(elementoId) {
  const el = document.getElementById(elementoId);
  if (el) el.classList.add('hidden');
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

function renderizarTopbar(esAdmin = false) {
  const sesion = obtenerSesion();
  if (!sesion) return;

  const topbarUsuario = document.getElementById('topbar-usuario');
  const topbarAvatar  = document.getElementById('topbar-avatar');

  if (topbarUsuario) {
    topbarUsuario.textContent = esAdmin
      ? 'Administrador'
      : `${sesion.nombre} ${sesion.apellido}`;
  }
  if (topbarAvatar) {
    topbarAvatar.textContent = esAdmin
      ? 'AD'
      : iniciales(sesion.nombre, sesion.apellido);
  }
}

// ── Votos (simulado en localStorage) ─────────────────────────────────────────

// TODO: En backend, los votos se guardarán en MySQL con INSERT INTO votos
// y la verificación se hará con SELECT COUNT(*) FROM votos WHERE usuario_id=? AND encuesta_id=?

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
