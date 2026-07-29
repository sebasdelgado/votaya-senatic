// login.js — Lógica de ingreso del votante por número de documento

// ════════════════════════════════════════════════════════════════════════
//  FLUJO GENERAL DE ESTE ARCHIVO
//
//  1. El usuario escribe (o ya tiene precargado) su número de documento
//     y presiona "Ingresar a votar" (o la tecla Enter).
//  2. Se valida que el campo no esté vacío y que tenga al menos 6
//     caracteres. Si algo falla, se muestra una alerta y se detiene.
//  3. Se consulta datos/votantes.json con obtenerJSON().
//  4. Se busca si el número existe. Si no, alerta de error.
//     Si sí existe, se guarda la sesión y se redirige a encuestas.html.
//  5. Al cargar el archivo, si ya hay sesión guardada, se redirige
//     automáticamente sin mostrar el formulario.
// ════════════════════════════════════════════════════════════════════════

// TODO: En backend, esta función hará fetch a 'api/login-votante.php'

async function ingresar() {
  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #1 — Leer el valor del campo de documento                  ║
  ║                                                                    ║
  ║  Obtén el elemento con id "numero-documento", lee su .value y      ║
  ║  quita espacios con .trim(). Guárdalo en una constante             ║
  ║  "documento".                                                      ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #2 — Ocultar alerta previa                                  ║
  ║                                                                    ║
  ║  Llama a ocultarAlerta('alerta-login') antes de evaluar nada,      ║
  ║  para que no quede visible un mensaje de un intento anterior.       ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #3 — Validar campo vacío                                    ║
  ║                                                                    ║
  ║  Si "documento" está vacío (!documento), muestra la alerta:        ║
  ║    "Por favor ingresa tu número de documento."                     ║
  ║  con tipo 'error' y detén la función con return.                   ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #4 — Validar longitud mínima                                ║
  ║                                                                    ║
  ║  Si documento.length < 6, muestra la alerta:                       ║
  ║    "El número de documento debe tener al menos 6 caracteres."      ║
  ║  y detén la función con return.                                     ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  // TODO: En backend reemplazar por fetch('api/login-votante.php', ...)

  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #5 — Obtener la lista de votantes                           ║
  ║                                                                    ║
  ║  Usa await obtenerJSON('votantes') y guarda el resultado en         ║
  ║  una constante "votantes".                                          ║
  ║  obtenerJSON ya agrega .json y la carpeta base (BASE_URL).          ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #6 — Manejar error de conexión                              ║
  ║                                                                    ║
  ║  Si "votantes" es null, muestra la alerta:                          ║
  ║    "Error al conectar con el servidor. Intenta de nuevo."          ║
  ║  y detén la función con return.                                     ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #7 — Buscar el votante por número de documento              ║
  ║                                                                    ║
  ║  Usa votantes.find() con una función flecha que compare            ║
  ║  v.numero_documento === documento.                                  ║
  ║  Si ninguno coincide, .find() devuelve undefined.                   ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #8 — Manejar documento no encontrado                        ║
  ║                                                                    ║
  ║  Si "votante" es falsy (undefined), muestra la alerta:             ║
  ║    "Documento no encontrado. Verifica el número e intenta de       ║
  ║    nuevo."                                                          ║
  ║  y detén la función con return.                                     ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #9 — Guardar sesión y redirigir                             ║
  ║                                                                    ║
  ║  Si llegaste aquí, el login fue exitoso:                            ║
  ║  1. Llama a guardarSesion({ ...votante, rol: 'votante' }).          ║
  ║     El operador ... (spread) copia todas las propiedades de          ║
  ║     "votante" y agrega la propiedad rol con valor 'votante'.         ║
  ║  2. Cambia window.location.href a 'pages/encuestas.html'.           ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */
}


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #10 — Conectar el botón con la función ingresar()            ║
║                                                                      ║
║  Usa addEventListener('click', ingresar) sobre el elemento           ║
║  con id 'btn-ingresar'. Pasa la función sin paréntesis.              ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #11 — Permitir ingreso con tecla Enter                       ║
║                                                                      ║
║  Agrega un listener 'keydown' al elemento 'numero-documento'.        ║
║  Si e.key === 'Enter', llama a ingresar().                           ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #12 — Redirigir automáticamente si ya hay sesión activa      ║
║                                                                      ║
║  Este bloque se ejecuta al cargar el archivo (fuera de funciones).   ║
║  1. Llama a obtenerSesion() y guarda el resultado en                  ║
║     "sesionActiva".                                                   ║
║  2. Si existe:                                                        ║
║     - rol 'admin'   → window.location.href = 'pages/admin-panel.html'║
║     - cualquier otro → window.location.href = 'pages/encuestas.html' ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */
