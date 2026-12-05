# Taller 2: Despliegue y publicación web con Vercel

Este sitio estático funciona como proyecto de práctica: publica ideas en un muro durante la sesión actual. Está hecho con HTML, CSS y JavaScript, sin dependencias ni configuración de compilación, para que puedas probar una publicación de carpeta.

## Probar localmente

Desde esta carpeta ejecuta:

```powershell
python -m http.server 8080
```

Abre <http://localhost:8080> y publica una o más ideas.

## Publicar en Vercel

1. Crea una cuenta o inicia sesión en [Vercel](https://vercel.com/).
2. Desde el panel, crea un proyecto nuevo y selecciona la opción para importar o desplegar un proyecto existente.
3. Usa el método de carga de carpeta que esté disponible en el panel o importa esta carpeta desde un repositorio Git.
4. Selecciona `taller-despliegue-vercel` como raíz del proyecto. No se requiere comando de build; el sitio se sirve como archivos estáticos.
5. Inicia el despliegue. Al terminar, abre la URL asignada por Vercel y comprueba el formulario y el diseño en un teléfono o en una ventana estrecha.

Los nombres de las opciones del panel pueden cambiar. Si la carga directa de carpeta no aparece, sube esta carpeta a un repositorio Git e impórtalo desde Vercel. No publiques archivos privados ni credenciales. La publicación requiere tu propia cuenta; este taller no se ha desplegado automáticamente.

## Archivos

- `index.html`: contenido y formulario.
- `style.css`: estilos y adaptación a pantallas pequeñas.
- `app.js`: interacción del muro.
