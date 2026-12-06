# Taller 5 — Consumo de API: clima de Manta

Aplicación web estática que consulta Open-Meteo mediante `fetch` (GET) y muestra la temperatura, velocidad del viento y hora de los datos en Manta, Ecuador. No requiere una clave API ni instalar dependencias.

## Ejecución

Abre `index.html` en un navegador con acceso a internet y pulsa **Consultar clima**. Abre las herramientas de desarrollo (F12) y selecciona Consola para examinar la respuesta JSON. En caso de error HTTP o de conexión, aparecerá un mensaje y se podrá reintentar.

## Archivos

- `index.html`: estructura de la interfaz.
- `estilos.css`: presentación visual según la guía.
- `aplicacion.js`: solicitud asíncrona, comprobación HTTP, lectura JSON y actualización del DOM.
- `pruebas.cjs`: pruebas automatizadas con respuestas simuladas; ejecutar `node --test pruebas.cjs`.

Las pruebas no sustituyen una consulta real con acceso a internet. La hora mostrada corresponde a los datos entregados por la API. Se deshabilita el botón durante la carga para evitar peticiones duplicadas.

Referencia: guía Taller API Clima Manta, Grupo 6; https://open-meteo.com/.
