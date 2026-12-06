// 1. Endpoint de Open-Meteo (coordenadas de Manta).
const URL_API = 'https://api.open-meteo.com/v1/forecast?latitude=-0.9677&longitude=-80.7089&current=temperature_2m,wind_speed_10m&timezone=auto';

// 2. Elementos del DOM.
const botonConsultar = document.getElementById('boton-consultar');
const mensaje = document.getElementById('mensaje');
const resultado = document.getElementById('resultado');
const temperatura = document.getElementById('temperatura');
const viento = document.getElementById('viento');
const hora = document.getElementById('hora');

// 3. Petición GET y procesamiento de la respuesta JSON.
async function consultarClima() {
    mensaje.className = '';
    mensaje.textContent = 'Cargando...';
    resultado.classList.add('oculto');
    botonConsultar.disabled = true;
    try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) {
            throw new Error('Código de estado: ' + respuesta.status);
        }
        const datos = await respuesta.json();
        console.log(datos);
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
