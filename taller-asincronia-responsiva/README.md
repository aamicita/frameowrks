# Taller 3: Programación asíncrona y diseño responsivo

La página simula una solicitud que tarda dos segundos, muestra los estados de carga y finalización, y distribuye tres tarjetas en fila o columna según el ancho de pantalla. El control **Activar reto extra** aplica la variante opcional: cuatro segundos y un cuarto usuario.

## Ejecutar

Abre `index.html` en un navegador o inicia un servidor local desde esta carpeta:

```powershell
python -m http.server 8080
```

Visita <http://localhost:8080>. Prueba el botón, cambia el tamaño de la ventana por debajo de 600 px y vuelve a cargar con el reto extra activado.

## Conceptos

- `obtenerUsuarios()` devuelve una `Promise` que representa una petición lenta.
- `cargarUsuarios()` usa `async`/`await` para esperar sin bloquear la interfaz.
- El diseño usa Flexbox y `@media (max-width: 600px)` para apilar las tarjetas en pantallas pequeñas.
