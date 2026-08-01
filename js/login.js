// login.js — Lógica de ingreso del votante por número de documento

// ════════════════════════════════════════════════════════════════════════
//  FLUJO GENERAL
//
//  1. Al cargar la página, permitirSoloNumeros() se activa en el campo
//     para bloquear caracteres no numéricos en tiempo real.
//  2. El usuario escribe su número y presiona el botón (o Enter).
//  3. Se oculta cualquier alerta previa.
//  4. Validaciones secuenciales:
//     a. Campo vacío → alerta y detener.
//     b. Solo números (esSoloNumeros) → alerta y detener.
//     c. Longitud válida (esLongitudDocumentoValida) → alerta y detener.
//  5. Se consulta datos/votantes.json con obtenerJSON().
//  6. Si falla la consulta → alerta de servidor y detener.
//  7. Se busca el documento. Si no existe → alerta y detener.
//  8. Si existe → guardarSesion() + redirigir a encuestas.html.
//  9. Al cargar el archivo, si ya hay sesión activa → redirigir
//     sin mostrar el formulario.
// ════════════════════════════════════════════════════════════════════════

async function ingresar() {
  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #1 — Leer y limpiar el valor del campo                     ║
  ║                                                                  ║
  ║  Obtén el elemento 'numero-documento', lee su .value y aplica    ║
  ║  .trim() para quitar espacios. Guárdalo en const "documento".    ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #2 — Ocultar alerta previa                                 ║
  ║                                                                  ║
  ║  Llama a ocultarAlerta('alerta-login') antes de evaluar nada.    ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #3 — Validar campo vacío                                   ║
  ║                                                                  ║
  ║  Si !documento, mostrar alerta:                                   ║
  ║    'Por favor ingresa tu número de documento.'                    ║
  ║  y return.                                                       ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #4 — Validar que el documento sea solo números             ║
  ║                                                                  ║
  ║  Usa esSoloNumeros(documento) (definida en app.js).              ║
  ║  Si devuelve false, mostrar alerta:                               ║
  ║    'El número de documento solo debe contener números.'           ║
  ║  y return.                                                       ║
  ║                                                                  ║
  ║  Pista: si esSoloNumeros devuelve false, la condición del if     ║
  ║  debe ser !esSoloNumeros(documento).                              ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #5 — Validar longitud del documento                        ║
  ║                                                                  ║
  ║  Usa esLongitudDocumentoValida(documento) (definida en app.js).  ║
  ║  Si devuelve false, mostrar alerta:                               ║
  ║    'El número de documento debe tener entre 6 y 15 dígitos.'     ║
  ║  y return.                                                       ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #6 — Consultar lista de votantes                           ║
  ║                                                                  ║
  ║  const votantes = await obtenerJSON('votantes')                   ║
  ║  obtenerJSON ya maneja BASE_URL y la extensión .json.             ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #7 — Manejar error de conexión                             ║
  ║                                                                  ║
  ║  Si votantes es null, mostrar alerta:                             ║
  ║    'Error al conectar con el servidor. Intenta de nuevo.'        ║
  ║  y return.                                                       ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #8 — Buscar el votante por número de documento             ║
  ║                                                                  ║
  ║  const votante = votantes.find(v => v.numero_documento ===       ║
  ║    documento)                                                    ║
  ║  Si no coincide nadie, .find() devuelve undefined.               ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #9 — Manejar documento no encontrado                       ║
  ║                                                                  ║
  ║  Si !votante, mostrar alerta:                                     ║
  ║    'Documento no encontrado. Verifica el número e intenta de     ║
  ║    nuevo.'                                                       ║
  ║  y return.                                                       ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #10 — Guardar sesión y redirigir                           ║
  ║                                                                  ║
  ║  1. guardarSesion({ ...votante, rol: 'votante' })                 ║
  ║     El spread (...votante) copia todas las propiedades del objeto ║
  ║     votante y agrega la propiedad rol con valor 'votante'.        ║
  ║  2. window.location.href = 'pages/encuestas.html'                ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */
}


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #11 — Activar filtro de solo números al cargar              ║
║                                                                    ║
║  Llama a permitirSoloNumeros() pasándole el elemento del campo     ║
║  'numero-documento'. Esta llamada va FUERA de ingresar(), para     ║
║  que el filtro se active apenas carga la página, no solo al        ║
║  presionar el botón.                                               ║
║                                                                    ║
║  permitirSoloNumeros(document.getElementById('numero-documento'))  ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #12 — Conectar el botón con ingresar()                      ║
║                                                                    ║
║  document.getElementById('btn-ingresar')                           ║
║    .addEventListener('click', ingresar)                            ║
║  Pasa la función sin paréntesis — no la ejecutes aquí.             ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #13 — Permitir ingreso con tecla Enter                      ║
║                                                                    ║
║  Agrega listener 'keydown' al campo 'numero-documento'.            ║
║  Si e.key === 'Enter' → llama a ingresar().                        ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #14 — Redirección automática si ya hay sesión activa        ║
║                                                                    ║
║  Bloque que se ejecuta al cargar el archivo (fuera de funciones):  ║
║  1. const sesionActiva = obtenerSesion()                           ║
║  2. Si existe:                                                     ║
║     - rol 'admin'  → 'pages/admin-panel.html'                      ║
║     - cualquier otro → 'pages/encuestas.html'                      ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */
