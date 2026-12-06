// 1. Endpoint de Open-Meteo (coordenadas de Manta).
const URL_API = 'https://api.open-meteo.com/v1/forecast?latitude=-0.9677&longitude=-80.7089&current=temperature_2m,wind_speed_10m&timezone=auto';

// Inyección de dependencias para probar la lógica sin ejecutar código dinámico.
function iniciarClima(documento, solicitar, registrar = console.log) {
    // 2. Elementos del DOM.
    const botonConsultar = documento.getElementById('boton-consultar');
    const mensaje = documento.getElementById('mensaje');
    const resultado = documento.getElementById('resultado');
    const temperatura = documento.getElementById('temperatura');
    const viento = documento.getElementById('viento');
    const hora = documento.getElementById('hora');

    // 3. Petición GET y procesamiento de la respuesta JSON.
    async function consultarClima() {
        mensaje.className = '';
        mensaje.textContent = 'Cargando...';
        resultado.classList.add('oculto');
        botonConsultar.disabled = true;
        try {
            const respuesta = await solicitar(URL_API);
            if (!respuesta.ok) {
                throw new Error('Código de estado: ' + respuesta.status);
            }
            const datos = await respuesta.json();
            registrar(datos);
            temperatura.textContent = datos.current.temperature_2m + ' ' + datos.current_units.temperature_2m;
            viento.textContent = datos.current.wind_speed_10m + ' ' + datos.current_units.wind_speed_10m;
            hora.textContent = datos.current.time.replace('T', ' ');
            mensaje.textContent = '';
            resultado.classList.remove('oculto');
        } catch (error) {
            mensaje.className = 'error';
            mensaje.textContent = 'No se pudo obtener el clima. ' + error.message;
        } finally {
            botonConsultar.disabled = false;
        }
    }

    // 4. Evento del botón.
    botonConsultar.addEventListener('click', consultarClima);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { iniciarClima };
} else {
    iniciarClima(document, url => fetch(url));
}
