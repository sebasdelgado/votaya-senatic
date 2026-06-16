// login.js — Lógica de ingreso del votante por número de documento

// ════════════════════════════════════════════════════════════════════════
//  FLUJO GENERAL DE ESTE ARCHIVO
//
//  1. El usuario escribe (o ya tiene precargado) su número de documento
//     y presiona "Ingresar a votar" (o la tecla Enter).
//  2. Se valida que el campo no esté vacío y que tenga al menos 6
//     caracteres. Si algo falla, se muestra una alerta y se detiene.
//  3. Se consulta la lista de votantes simulada (datos/votantes.json)
//     usando obtenerJSON().
//  4. Se busca si el número de documento ingresado existe en esa lista.
//     - Si NO existe, se muestra una alerta de error.
//     - Si SÍ existe, se guarda la sesión con guardarSesion() y se
//       redirige a pages/encuestas.html.
//  5. Además, al cargar el archivo, si el usuario YA tiene una sesión
//     guardada, se le redirige automáticamente sin mostrar el formulario
//     (a admin-panel.html si es admin, o a encuestas.html si es votante).
// ════════════════════════════════════════════════════════════════════════


// TODO: En backend, esta función hará fetch a 'api/login-votante.php'
// que ejecutará: SELECT * FROM usuarios WHERE numero_documento = ? AND rol = 'votante'
// Si existe, PHP iniciará la sesión con session_start() y $_SESSION['usuario']

async function ingresar() {
  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #1 — Leer el valor del campo de documento                  ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Obtén el elemento con id "numero-documento" usando                ║
  ║  document.getElementById(), lee su propiedad .value, y quita        ║
  ║  espacios al inicio/final con .trim().                              ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Declara una constante "documento".                              ║
  ║  2. Encadena .value.trim() sobre el resultado de                   ║
  ║     getElementById('numero-documento').                            ║
  ║                                                                    ║
  ║  Estructura esperada:                                              ║
  ║    const documento = document.getElementById('numero-documento')  ║
  ║      .// TU CÓDIGO AQUÍ ;                                        ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #2 — Ocultar cualquier alerta anterior                     ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Antes de validar nada, oculta el contenedor de alertas para que   ║
  ║  no quede un mensaje de un intento anterior visible mientras        ║
  ║  evalúas el nuevo intento.                                          ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  Llama a la función ocultarAlerta() (definida en app.js) pasando    ║
  ║  el id 'alerta-login'.                                              ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #3 — Validar que el documento no esté vacío                ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Si "documento" es una cadena vacía (falsy), muestra una alerta    ║
  ║  de error con el mensaje exacto:                                    ║
  ║    "Por favor ingresa tu número de documento."                     ║
  ║  y detén la ejecución de la función con return.                    ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Usa un if (!documento) { ... }                                  ║
  ║  2. Dentro, llama a mostrarAlerta('alerta-login', mensaje, 'error') ║
  ║     (el tercer parámetro 'error' es opcional porque es el valor     ║
  ║     por defecto, pero puedes incluirlo para que sea explícito).     ║
  ║  3. Después de mostrar la alerta, usa return; para salir.           ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #4 — Validar la longitud mínima del documento               ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Si "documento" tiene menos de 6 caracteres, muestra una alerta     ║
  ║  de error con el mensaje exacto:                                    ║
  ║    "El número de documento debe tener al menos 6 caracteres."      ║
  ║  y detén la ejecución con return.                                   ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Usa documento.length para obtener la cantidad de caracteres.    ║
  ║  2. Compara con el operador < contra el número 6.                   ║
  ║  3. Igual que en el TODO anterior: mostrarAlerta() + return.        ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  // TODO: En backend reemplazar por: fetch('api/login-votante.php', { method:'POST', body: formData })

  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #5 — Obtener la lista de votantes simulada                 ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Llama a la función obtenerJSON() (definida en app.js), que hace    ║
  ║  fetch al archivo datos/votantes.json y devuelve un arreglo de       ║
  ║  votantes (o null si algo falló).                                   ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Declara una constante "votantes".                               ║
  ║  2. Usa await obtenerJSON('votantes') — recuerda que obtenerJSON    ║
  ║     ya agrega la extensión .json y la carpeta base por ti.          ║
  ║                                                                    ║
  ║  Estructura esperada:                                              ║
  ║    const votantes = await // TU CÓDIGO AQUÍ ;                    ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #6 — Manejar error de conexión                              ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Si "votantes" es null (obtenerJSON() devuelve null cuando el        ║
  ║  fetch falla), muestra una alerta de error con el mensaje exacto:   ║
  ║    "Error al conectar con el servidor. Intenta de nuevo."          ║
  ║  y detén la ejecución con return.                                   ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  Mismo patrón que los TODOs #3 y #4: if (!votantes) { ... return; }║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #7 — Buscar el votante por número de documento              ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Busca dentro del arreglo "votantes" el objeto cuya propiedad        ║
  ║  numero_documento sea igual al valor que escribió el usuario.        ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Declara una constante "votante".                                ║
  ║  2. Usa el método .find() del arreglo con una función flecha:        ║
  ║     v => v.numero_documento === documento                           ║
  ║                                                                    ║
  ║  Estructura esperada:                                              ║
  ║    const votante = votantes.find(v => // TU CÓDIGO AQUÍ );       ║
  ║                                                                    ║
  ║  Si ningún elemento cumple la condición, .find() devuelve            ║
  ║  undefined — eso es lo que se aprovechará en el siguiente TODO.     ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #8 — Manejar documento no encontrado                        ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Si "votante" es undefined (no se encontró), muestra una alerta     ║
  ║  de error con el mensaje exacto:                                    ║
  ║    "Documento no encontrado. Verifica el número e intenta de       ║
  ║    nuevo."                                                          ║
  ║  y detén la ejecución con return.                                   ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  Mismo patrón que los TODOs anteriores: if (!votante) { ... return; }║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */


  /*
  ╔══════════════════════════════════════════════════════════════════╗
  ║  TODO #9 — Guardar la sesión y redirigir                          ║
  ║                                                                    ║
  ║  Qué hacer:                                                       ║
  ║  Si llegaste hasta aquí, el login fue exitoso. Debes:               ║
  ║    1. Guardar en sessionStorage los datos del votante encontrado,   ║
  ║       agregando además la propiedad rol con el valor 'votante'.     ║
  ║    2. Redirigir al navegador hacia pages/encuestas.html.            ║
  ║                                                                    ║
  ║  Cómo hacerlo:                                                     ║
  ║  1. Llama a guardarSesion() (definida en app.js) pasando un          ║
  ║     objeto que combine todas las propiedades de "votante" con una   ║
  ║     nueva propiedad rol: 'votante'. Usa el operador de propagación   ║
  ║     (spread) ... para copiar las propiedades de "votante":          ║
  ║       guardarSesion({ ...votante, rol: 'votante' });                ║
  ║  2. Cambia window.location.href al valor 'pages/encuestas.html'.    ║
  ╚══════════════════════════════════════════════════════════════════╝
  */
  /* TU CÓDIGO AQUÍ */

}


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #10 — Conectar el botón de ingreso con la función ingresar() ║
║                                                                      ║
║  Qué hacer:                                                         ║
║  Cuando el usuario haga clic en el botón "Ingresar a votar", debe     ║
║  ejecutarse la función ingresar() definida arriba.                    ║
║                                                                      ║
║  Cómo hacerlo:                                                       ║
║  Usa document.getElementById('btn-ingresar').addEventListener()       ║
║  escuchando el evento 'click', y como segundo argumento pasa la        ║
║  función ingresar (sin paréntesis, sin ejecutarla).                    ║
║                                                                      ║
║  Estructura esperada:                                                ║
║    document.getElementById('btn-ingresar').// TU CÓDIGO AQUÍ ;     ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #11 — Permitir ingresar con la tecla Enter                   ║
║                                                                      ║
║  Qué hacer:                                                         ║
║  Si el usuario está escribiendo en el campo de documento y presiona   ║
║  la tecla Enter, debe ejecutarse exactamente lo mismo que al            ║
║  presionar el botón.                                                  ║
║                                                                      ║
║  Cómo hacerlo:                                                       ║
║  1. Agrega un listener de 'keydown' al elemento                       ║
║     'numero-documento' con addEventListener.                          ║
║  2. La función que recibe el evento (puedes llamarlo "e") debe         ║
║     revisar si e.key === 'Enter'.                                     ║
║  3. Si es así, llama a ingresar().                                     ║
║                                                                      ║
║  Estructura esperada:                                                ║
║    document.getElementById('numero-documento').addEventListener(     ║
║      'keydown',                                                       ║
║      function (e) {                                                  ║
║        if (// TU CÓDIGO AQUÍ ) ingresar();                          ║
║      }                                                                ║
║    );                                                                 ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */


/*
╔════════════════════════════════════════════════════════════════════╗
║  TODO #12 — Redirigir automáticamente si ya hay sesión activa      ║
║                                                                      ║
║  Qué hacer:                                                         ║
║  Este bloque se ejecuta inmediatamente al cargar el archivo (no       ║
║  está dentro de ninguna función). Debe revisar si ya existe una       ║
║  sesión guardada y, si existe, redirigir según el rol:                ║
║    - rol 'admin'   → pages/admin-panel.html                          ║
║    - cualquier otro (votante) → pages/encuestas.html                  ║
║                                                                      ║
║  Cómo hacerlo:                                                       ║
║  1. Declara una constante "sesionActiva" usando obtenerSesion()       ║
║     (definida en app.js).                                             ║
║  2. Si sesionActiva existe (if (sesionActiva) { ... }):                ║
║     a. Revisa si sesionActiva.rol === 'admin'.                        ║
║        - Si es así, cambia window.location.href a                     ║
║          'pages/admin-panel.html'.                                    ║
║        - Si no (else), cambia window.location.href a                  ║
║          'pages/encuestas.html'.                                      ║
║                                                                      ║
║  Estructura esperada:                                                ║
║    const sesionActiva = // TU CÓDIGO AQUÍ ;                         ║
║    if (sesionActiva) {                                                ║
║      if (// TU CÓDIGO AQUÍ ) {                                      ║
║        window.location.href = // TU CÓDIGO AQUÍ ;                  ║
║      } else {                                                        ║
║        window.location.href = // TU CÓDIGO AQUÍ ;                  ║
║      }                                                                ║
║    }                                                                  ║
╚════════════════════════════════════════════════════════════════════╝
*/
/* TU CÓDIGO AQUÍ */
