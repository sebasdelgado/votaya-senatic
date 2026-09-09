
const sesion = requiereVotante();
renderizarTopbarVotante();

async function cargarEncuestas() {
    const [encuestas, candidatos] = await Promise.all([
        obtenerJSON('encuestas'),
        obtenerJSON('candidatos')
    ]);

    const contenedor = document.getElementById('lista-encuestas');

    if(!encuestas || encuestas.length === 0 ) {
        mostrarVacio('lista-encuestas', 'No hay encuestas disponibles por el momento.');
        return;
    }

    let html = '';

    for(let i = 0; i < encuestas.length; i++ ) {
        html += renderEncuesta(encuestas[i], candidatos);
    }

    contenedor.innerHTML = html;
}

function renderEncuesta(enc, candidatos) {
    
}

cargarEncuestas();