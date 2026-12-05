export class TaskController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.model.bindTaskListChanged(this.onTaskListChanged);
    this.view.bindAddTask(this.handleAddTask);
    this.view.bindToggleTask(this.handleToggleTask);
    this.view.bindDeleteTask(this.handleDeleteTask);
    this.onTaskListChanged(this.model.getAll());
  }

  onTaskListChanged = (tasks) => {
    this.view.render(tasks);
  };

  handleAddTask = (title, priority) => {
    this.model.add(title, priority);
  };

  handleToggleTask = (id) => {
    this.model.toggleComplete(id);
  };

  handleDeleteTask = (id) => {
    this.model.delete(id);
  };
}
