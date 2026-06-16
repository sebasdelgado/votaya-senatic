// app.js — Funciones compartidas del sistema VotaYa
//
// ════════════════════════════════════════════════════════════════════════
//  CÓMO FUNCIONA ESTE ARCHIVO
//
//  Este archivo contiene funciones que serán usadas por VARIAS pantallas
//  del sistema (no solo por la de login). A medida que avancemos sprint a
//  sprint, cada equipo completará las funciones que su pantalla necesite
//  por primera vez.
//
//  En este sprint (HU-01 — Login Votante), tu equipo debe completar las
//  funciones marcadas con TODO:
//    - obtenerSesion()
//    - guardarSesion()
//    - obtenerJSON()
//    - mostrarAlerta()
//    - ocultarAlerta()
//
//  El resto de funciones (cerrarSesion, requiereVotante, requiereAdmin,
//  utilidades de fecha/edad, topbar, votos, etc.) ya están completas:
//  pertenecen a pantallas futuras y por ahora solo debes saber que existen,
//  sin necesidad de modificarlas.
// ════════════════════════════════════════════════════════════════════════

// TODO: En la fase de backend, reemplazar BASE_URL por la ruta real del servidor PHP
const BASE_URL = '../datos';

// ── Sesión ────────────────────────────────────────────────────────────────────

// TODO: En backend, la sesión se manejará con $_SESSION en PHP
// Por ahora se simula con sessionStorage del navegador

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #1 — Leer la sesión guardada                                ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Devolver el objeto de sesión guardado en sessionStorage, o null    ║
║  si no hay ninguna sesión guardada.                                 ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Usa sessionStorage.getItem('votaya_usuario') para obtener el     ║
║     valor guardado (será un string en formato JSON, o null).        ║
║  2. Si "datos" tiene un valor (es truthy), conviértelo de vuelta a   ║
║     un objeto con JSON.parse(). Si es null, simplemente devuelve     ║
║     null.                                                          ║
║                                                                    ║
║  Pista de sintaxis — operador ternario:                            ║
║    condicion ? valorSiVerdadero : valorSiFalso                      ║
║                                                                    ║
║  Estructura esperada:                                              ║
║    function obtenerSesion() {                                       ║
║      const datos = sessionStorage.getItem('votaya_usuario');        ║
║      return datos ? // TU CÓDIGO AQUÍ  : null;                    ║
║    }                                                               ║
╚══════════════════════════════════════════════════════════════════╝
*/
function obtenerSesion() {
  const datos = sessionStorage.getItem('votaya_usuario');
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #2 — Guardar la sesión                                      ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Guardar el objeto "usuario" recibido como parámetro en             ║
║  sessionStorage, convertido a texto JSON.                            ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  Usa sessionStorage.setItem('votaya_usuario', ...), donde el          ║
║  segundo argumento sea el resultado de JSON.stringify(usuario).      ║
║                                                                    ║
║  Estructura esperada:                                              ║
║    function guardarSesion(usuario) {                                ║
║      sessionStorage.setItem('votaya_usuario', // TU CÓDIGO AQUÍ );║
║    }                                                               ║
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

// TODO: En backend, estas funciones harán fetch a archivos .php en lugar de .json
// Ejemplo: fetch('../api/encuestas.php') en vez de fetch('../datos/encuestas.json')

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #3 — Obtener datos simulados desde un archivo JSON          ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Recibir el nombre de un archivo (sin extensión), hacer fetch a       ║
║  BASE_URL/archivo.json, y devolver los datos ya convertidos a        ║
║  objeto/array de JavaScript. Si algo falla, debe devolver null en     ║
║  vez de dejar que el error rompa el programa.                        ║
║                                                                    ║
║  Cómo hacerlo (paso a paso):                                       ║
║  1. Dentro del bloque try, declara "respuesta" usando                ║
║     await fetch(`${BASE_URL}/${archivo}.json`) — nota el uso de       ║
║     template literals con backticks (`) para insertar variables       ║
║     dentro del texto.                                              ║
║  2. Si respuesta.ok es false, lanza un error con                      ║
║     throw new Error(`Error al cargar ${archivo}`).                   ║
║  3. Si todo va bien, retorna await respuesta.json() (esto convierte    ║
║     el cuerpo de la respuesta de JSON a objeto/array de JS).          ║
║  4. En el bloque catch, registra el error en consola con               ║
║     console.error(error) y retorna null.                             ║
║                                                                    ║
║  Estructura esperada:                                              ║
║    async function obtenerJSON(archivo) {                             ║
║      try {                                                          ║
║        const respuesta = await // TU CÓDIGO AQUÍ ;                 ║
║        if (!respuesta.ok) throw new Error(// TU CÓDIGO AQUÍ );     ║
║        return // TU CÓDIGO AQUÍ ;                                  ║
║      } catch (error) {                                              ║
║        // TU CÓDIGO AQUÍ                                         ║
║        return null;                                                ║
║      }                                                              ║
║    }                                                               ║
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

function iniciales(nombre, apellido) {
  return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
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

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #4 — Mostrar una alerta en pantalla                         ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Buscar un elemento por su id, cambiarle la clase para que se        ║
║  vea como una alerta del tipo indicado (error / éxito / info),       ║
║  escribir dentro un icono + el mensaje, y hacerlo visible.            ║
║                                                                    ║
║  Cómo hacerlo (paso a paso):                                       ║
║  1. Busca el elemento con document.getElementById(elementoId) y       ║
║     guárdalo en una constante "el".                                  ║
║  2. Si "el" no existe (!el), usa return; para no continuar.           ║
║  3. Cambia el.className al texto `alerta alerta-${tipo}` (usa         ║
║     template literals con backticks).                                ║
║  4. Cambia el.innerHTML para incluir un icono <i> con la clase         ║
║     "ti ti-NOMBRE_ICONO" seguido del mensaje. El nombre del icono      ║
║     depende del tipo:                                              ║
║       - 'error'  → 'alert-circle'                                    ║
║       - 'exito'  → 'circle-check'                                    ║
║       - cualquier otro (ej. 'info') → 'info-circle'                  ║
║     Pista: puedes anidar operadores ternarios para esto:              ║
║       tipo === 'error' ? 'alert-circle' : tipo === 'exito' ?          ║
║       'circle-check' : 'info-circle'                                  ║
║  5. Cambia el.style.display a 'flex' para que la alerta sea visible    ║
║     (recuerda que .alerta-oculta usa display: none).                  ║
║                                                                    ║
║  Estructura esperada:                                              ║
║    function mostrarAlerta(elementoId, mensaje, tipo = 'error') {     ║
║      const el = document.getElementById(elementoId);                ║
║      if (// TU CÓDIGO AQUÍ ) return;                               ║
║      el.className = // TU CÓDIGO AQUÍ ;                           ║
║      el.innerHTML = // TU CÓDIGO AQUÍ ;                            ║
║      el.style.display = // TU CÓDIGO AQUÍ ;                       ║
║    }                                                               ║
╚══════════════════════════════════════════════════════════════════╝
*/
function mostrarAlerta(elementoId, mensaje, tipo = 'error') {
  const el = document.getElementById(elementoId);
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #5 — Ocultar una alerta                                     ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Buscar un elemento por su id y, si existe, ocultarlo cambiando       ║
║  su estilo display a 'none'.                                       ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Busca el elemento con document.getElementById(elementoId).        ║
║  2. Si el elemento existe, cambia su el.style.display a 'none'.       ║
║                                                                    ║
║  Estructura esperada:                                              ║
║    function ocultarAlerta(elementoId) {                             ║
║      const el = document.getElementById(elementoId);                ║
║      if (el) // TU CÓDIGO AQUÍ ;                                   ║
║    }                                                               ║
╚══════════════════════════════════════════════════════════════════╝
*/
function ocultarAlerta(elementoId) {
  const el = document.getElementById(elementoId);
  /* TU CÓDIGO AQUÍ */
}

function mostrarCargando(contenedorId, mensaje = 'Cargando...') {
  const el = document.getElementById(contenedorId);
  if (el) el.innerHTML = `<div class="cargando"><i class="ti ti-loader"></i> ${mensaje}</div>`;
}

function mostrarVacio(contenedorId, mensaje = 'No hay datos disponibles.') {
  const el = document.getElementById(contenedorId);
  if (el) el.innerHTML = `<div class="vacio"><i class="ti ti-inbox"></i><br>${mensaje}</div>`;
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
