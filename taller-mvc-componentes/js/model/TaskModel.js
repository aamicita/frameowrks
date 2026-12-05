const priorities = new Set(["Baja", "Media", "Alta"]);

export class TaskModel {
  constructor() {
    this.tasks = [
      {
        id: 1,
        title: "Definir la arquitectura MVC",
        priority: "Alta",
        completed: true,
      },
      {
        id: 2,
        title: "Crear componentes reutilizables",
        priority: "Media",
        completed: false,
      },
    ];
    this.nextId = 3;
    this.onTaskListChanged = null;
  }

  bindTaskListChanged(callback) {
    this.onTaskListChanged = callback;
  }

  _commit(tasks) {
    this.tasks = tasks;
    this.onTaskListChanged?.(this.getAll());
  }

  getAll() {
    return this.tasks.map((task) => ({ ...task }));
  }

  add(title, priority) {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      throw new TypeError("El título de la tarea no puede estar vacío.");
    }
    if (!priorities.has(priority)) {
      throw new TypeError("La prioridad seleccionada no es válida.");
    }

    this._commit([
      ...this.tasks,
      {
        id: this.nextId++,
        title: cleanTitle,
        priority,
        completed: false,
      },
    ]);
  }

  toggleComplete(id) {
    if (!this.tasks.some((task) => task.id === id)) return;

    this._commit(
      this.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  delete(id) {
    if (!this.tasks.some((task) => task.id === id)) return;
    this._commit(this.tasks.filter((task) => task.id !== id));
  }
}
