// app.js — Funciones compartidas del sistema VotaYa
//
// ════════════════════════════════════════════════════════════════════════
//  HU-01 — Login Votante
//
//  Este archivo contiene solo las funciones que login.js necesita en
//  este sprint. El resto se irá agregando en sprints posteriores a
//  medida que cada pantalla las requiera.
//
//  Funciones que debes completar en este sprint:
//    - obtenerSesion()
//    - guardarSesion()
//    - obtenerJSON()
//    - mostrarAlerta()
//    - ocultarAlerta()
// ════════════════════════════════════════════════════════════════════════

// TODO: En backend, reemplazar BASE_URL por la ruta real del servidor PHP
const BASE_URL = '../datos';

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #1 — Leer la sesión guardada                                ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Devolver el objeto de sesión guardado en sessionStorage, o null    ║
║  si no hay ninguna sesión.                                          ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Usa sessionStorage.getItem('votaya_usuario').                   ║
║  2. Si el valor existe (truthy), conviértelo con JSON.parse().      ║
║     Si es null, devuelve null.                                      ║
║                                                                    ║
║  Pista — operador ternario:                                        ║
║    condicion ? valorSiVerdadero : valorSiFalso                      ║
╚══════════════════════════════════════════════════════════════════╝
*/
function obtenerSesion() {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #2 — Guardar la sesión                                      ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Guardar el objeto "usuario" en sessionStorage como texto JSON.     ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  Usa sessionStorage.setItem('votaya_usuario', JSON.stringify(       ║
║  usuario)).                                                         ║
╚══════════════════════════════════════════════════════════════════╝
*/
function guardarSesion(usuario) {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #3 — Obtener datos desde un archivo JSON simulado           ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Recibir el nombre de un archivo (sin extensión), hacer fetch a    ║
║  BASE_URL/archivo.json y devolver los datos como objeto/arreglo.   ║
║  Si algo falla, devolver null.                                      ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Dentro del try: await fetch(`${BASE_URL}/${archivo}.json`).     ║
║     Los backticks (`) permiten insertar variables con ${}.          ║
║  2. Si !respuesta.ok, lanza error: throw new Error(...).            ║
║  3. Retorna await respuesta.json().                                 ║
║  4. En el catch: console.error(error) y retorna null.               ║
╚══════════════════════════════════════════════════════════════════╝
*/
async function obtenerJSON(archivo) {
  try {
    /* TU CÓDIGO AQUÍ */
  } catch (error) {
    /* TU CÓDIGO AQUÍ */
  }
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #4 — Mostrar una alerta en pantalla                         ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Buscar un elemento por su id, asignarle las clases Tailwind        ║
║  correspondientes al tipo de alerta, escribir el mensaje con        ║
║  icono, y hacerlo visible.                                          ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Busca el elemento con document.getElementById(elementoId).      ║
║  2. Si !el, usa return; inmediatamente.                             ║
║  3. Usa el objeto "variantes" ya definido abajo para obtener las    ║
║     clases del tipo de alerta.                                      ║
║  4. Elige el icono según el tipo:                                   ║
║       'error'  → 'alert-circle'                                     ║
║       'exito'  → 'circle-check'                                     ║
║       otro     → 'info-circle'                                      ║
║  5. Asigna el className completo:                                   ║
║       `flex items-start gap-2.5 px-4 py-3 rounded-md               ║
║        text-[13px] mb-4 border ${variantes[tipo] || variantes.error}`║
║  6. Asigna el innerHTML:                                            ║
║       `<i class="ti ti-ICONO text-base mt-px shrink-0"></i>        ║
║        MENSAJE`                                                      ║
║                                                                    ║
║  IMPORTANTE — clases Tailwind y concatenación:                      ║
║  El objeto "variantes" ya tiene las clases de color como strings    ║
║  completos y estáticos. Tailwind Play CDN NO reconoce clases        ║
║  armadas por concatenación de strings (ej. 'bg-' + color).          ║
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
║  TODO #5 — Ocultar una alerta                                     ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Buscar un elemento por su id y, si existe, ocultarlo              ║
║  agregándole la clase "hidden" de Tailwind (display: none).         ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Busca el elemento con document.getElementById(elementoId).      ║
║  2. Si existe, usa el.classList.add('hidden').                      ║
║                                                                    ║
║  Nota: a diferencia de el.style.display = 'none', classList.add    ║
║  preserva las demás clases del elemento. Así cuando mostrarAlerta   ║
║  reemplaza el className completo, no hay conflicto.                  ║
╚══════════════════════════════════════════════════════════════════╝
*/
function ocultarAlerta(elementoId) {
  /* TU CÓDIGO AQUÍ */
}
