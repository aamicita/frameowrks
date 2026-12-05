# Taller 4: Aplicaciones Web Reactivas en JavaScript

Aplicación de catálogo y carrito de compras que demuestra los principios de reactividad del taller: fuente única de verdad, patrón Observer/Pub-Sub, datos derivados y flujo unidireccional **evento → estado → renderizado**. Permite buscar productos, administrar cantidades, calcular subtotal e IVA (15 %), confirmar el pedido y observar el estado en formato JSON.

## Ejecutar

Abre `index.html` con Live Server en VS Code o inicia un servidor local desde esta carpeta:

```powershell
python -m http.server 8080
```

Visita <http://localhost:8080>.

## Archivos

- `index.html`: estructura del catálogo, carrito y panel de estado.
- `styles.css`: diseño y adaptación a pantallas pequeñas.
- `app.js`: estado, suscripciones, acciones y renderizado de la interfaz.
