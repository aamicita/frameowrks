# Taller 1: Patrón MVC + Web Components

Gestor de tareas en JavaScript puro. El modelo administra los datos sin conocer el DOM; la vista renderiza componentes y comunica acciones con eventos; el controlador conecta ambas partes.

## Ejecutar

Desde esta carpeta, inicia un servidor local:

```powershell
python -m http.server 8080
```

Abre <http://localhost:8080>. Los módulos ES no funcionan correctamente al abrir `index.html` directamente como archivo.

## Probar el modelo

Requiere Node.js:

```powershell
npm test
```

## Estructura

- `js/model/TaskModel.js`: estado, reglas y notificaciones del modelo.
- `js/view/TaskView.js`: renderizado y conexión de eventos.
- `js/view/components/TaskForm.js`: formulario `<task-form>` con Shadow DOM.
- `js/view/components/TaskCard.js`: tarjeta `<task-card>` con Shadow DOM.
- `js/controller/TaskController.js`: coordinación entre vista y modelo.
- `js/app.js`: punto de entrada.

Prueba agregar una tarea, cambiar su prioridad, completarla y eliminarla. Los componentes no acceden al modelo; se comunican mediante eventos personalizados.
