import "./components/TaskForm.js";
import "./components/TaskCard.js";

export class TaskView {
  constructor() {
    this.taskListContainer = document.getElementById("taskListContainer");
    this.taskCounter = document.getElementById("taskCounter");
    this.emptyState = document.getElementById("emptyState");
    this.taskForm = document.getElementById("taskFormComponent");
  }

  render(tasks) {
    this.taskCounter.textContent = String(tasks.length);
    this.taskCounter.setAttribute(
      "aria-label",
      `${tasks.length} ${tasks.length === 1 ? "tarea" : "tareas"}`,
    );
    this.emptyState.hidden = tasks.length > 0;

    const cards = tasks.map((task) => {
      const card = document.createElement("task-card");
      card.taskData = task;
      return card;
    });
    this.taskListContainer.replaceChildren(...cards);
  }

  bindAddTask(handler) {
    this.taskForm.addEventListener("task-created", (event) => {
      handler(event.detail.title, event.detail.priority);
    });
  }

  bindToggleTask(handler) {
    this.taskListContainer.addEventListener("task-toggle", (event) => {
      handler(event.detail.id);
    });
  }

  bindDeleteTask(handler) {
    this.taskListContainer.addEventListener("task-delete", (event) => {
      handler(event.detail.id);
    });
  }
}
