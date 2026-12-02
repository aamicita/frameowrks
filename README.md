# Talleres de frameworks

Se prepararon cinco aplicaciones independientes para practicar los conceptos de los materiales: React, Angular, Vue, Svelte y Qwik. No se incluye enlace de repositorio Git.

## Requisitos

- Node.js y npm.
- Un navegador moderno.
- Instalar dependencias dentro de cada carpeta antes de ejecutar el proyecto.

## Aplicaciones

| Carpeta | Práctica | Comando |
| --- | --- | --- |
| `react-login` | Login con modal de validación y contador de “Me gusta” usando `useState`. Credenciales de demostración: `admin@correo.com` / `1234`. | `npm run dev` |
| `angular-tutorias` | Registro de tutorías con señales, contador de registros y alternancia de estado. | `npm start` |
| `vue-pacientes` | CRUD de pacientes, validación de campos y persistencia local en el navegador. | `npm run dev` |
| `svelte-contador` | Saludo reactivo y contador para aumentar, disminuir y reiniciar. | `npm run dev` |
| `qwik-pacientes` | CRUD de pacientes con estado Qwik, validación y persistencia local. | `npm run dev` |

Para cada práctica, abre una terminal dentro de su carpeta y ejecuta:

```powershell
npm install
npm run dev
```

En Angular, utiliza `npm start`. Cada servidor local muestra la dirección que se debe abrir en el navegador.

## Nota sobre el material

Los adjuntos proporcionan guías para React, Angular, Svelte y Qwik; no se encontró un archivo de Vue. Para completar la lista de frameworks de la consigna, Vue se implementó como una práctica de registro de pacientes con operaciones de crear, listar, editar y eliminar. Los datos de pacientes son solo para demostración y se almacenan en `localStorage`; no se usa un servidor ni una base de datos.

## Documentación

El informe `Talleres_Frameworks.pdf` resume objetivos, implementación, validaciones y formas de ejecutar cada taller. Está preparado sin enlace Git, de acuerdo con la indicación recibida.
