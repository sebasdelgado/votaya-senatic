// app.js — Funciones compartidas del sistema VotaYa
//
// ════════════════════════════════════════════════════════════════════════
//  En este sprint (HU-01 — Login Votante) debes completar las 5
//  funciones marcadas con TODO. Son las únicas que login.js necesita
//  para funcionar. El resto de funciones compartidas se irán agregando
//  en los siguientes sprints, a medida que cada pantalla las requiera.
// ════════════════════════════════════════════════════════════════════════

const BASE_URL = '../datos';

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #1 — Leer la sesión guardada                                ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Devolver el objeto de sesión guardado en sessionStorage, o null    ║
║  si no hay ninguna sesión guardada.                                 ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Usa sessionStorage.getItem('votaya_usuario') para obtener el    ║
║     valor guardado (será un string JSON, o null).                   ║
║  2. Si el valor existe (truthy), conviértelo a objeto con           ║
║     JSON.parse(). Si es null, devuelve null.                        ║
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
║  Usa sessionStorage.setItem('votaya_usuario', ...) pasando como     ║
║  segundo argumento JSON.stringify(usuario).                         ║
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
║  BASE_URL/archivo.json y devolver los datos como objeto/arreglo    ║
║  de JavaScript. Si algo falla, devolver null.                       ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Dentro del try, usa await fetch(`${BASE_URL}/${archivo}.json`). ║
║     Los backticks (`) permiten insertar variables con ${}.          ║
║  2. Si !respuesta.ok, lanza un error con throw new Error(...).      ║
║  3. Retorna await respuesta.json() para convertir la respuesta.     ║
║  4. En el catch, registra el error con console.error(error) y       ║
║     retorna null.                                                   ║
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
║  Buscar un elemento por su id, cambiar su clase y contenido para   ║
║  mostrar un mensaje de alerta del tipo indicado, y hacerlo         ║
║  visible.                                                          ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Busca el elemento con document.getElementById(elementoId).      ║
║  2. Si no existe (!el), usa return; para no continuar.              ║
║  3. Cambia el.className a `alerta alerta-${tipo}`.                  ║
║  4. Cambia el.innerHTML a un <i> con el icono correspondiente       ║
║     seguido del mensaje. El icono según el tipo:                    ║
║       'error'  → 'alert-circle'                                     ║
║       'exito'  → 'circle-check'                                     ║
║       otro     → 'info-circle'                                      ║
║     Pista — ternarios anidados:                                     ║
║       tipo === 'error' ? 'alert-circle' :                           ║
║       tipo === 'exito' ? 'circle-check' : 'info-circle'             ║
║  5. Cambia el.style.display a 'flex' para hacerlo visible.          ║
╚══════════════════════════════════════════════════════════════════╝
*/
function mostrarAlerta(elementoId, mensaje, tipo = 'error') {
  /* TU CÓDIGO AQUÍ */
}

/*
╔══════════════════════════════════════════════════════════════════╗
║  TODO #5 — Ocultar una alerta                                     ║
║                                                                    ║
║  Qué debe hacer:                                                  ║
║  Buscar un elemento por su id y, si existe, ocultarlo.             ║
║                                                                    ║
║  Cómo hacerlo:                                                     ║
║  1. Busca el elemento con document.getElementById(elementoId).      ║
║  2. Si existe, cambia su el.style.display a 'none'.                 ║
╚══════════════════════════════════════════════════════════════════╝
*/
function ocultarAlerta(elementoId) {
  /* TU CÓDIGO AQUÍ */
}
