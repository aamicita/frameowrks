import test from "node:test";
import assert from "node:assert/strict";
import { TaskModel } from "../js/model/TaskModel.js";

test("adds a trimmed task and notifies subscribers with a separate snapshot", () => {
  const model = new TaskModel();
  let received;
  model.bindTaskListChanged((tasks) => {
    received = tasks;
  });

  model.add("  Revisar el proyecto  ", "Alta");

  assert.equal(model.getAll().at(-1).title, "Revisar el proyecto");
  assert.equal(model.getAll().at(-1).priority, "Alta");
  assert.equal(received.length, 3);
  received[0].title = "cambio externo";
  assert.notEqual(model.getAll()[0].title, "cambio externo");
});

test("rejects empty titles and unsupported priorities", () => {
  const model = new TaskModel();

  assert.throws(() => model.add("   ", "Media"), /título/);
  assert.throws(() => model.add("Tarea", "Urgente"), /prioridad/);
  assert.equal(model.getAll().length, 2);
});

test("toggles completion and removes only the requested task", () => {
  const model = new TaskModel();
  const firstTask = model.getAll()[0];

  model.toggleComplete(firstTask.id);
  assert.equal(model.getAll()[0].completed, false);

  model.delete(firstTask.id);
  assert.deepEqual(
    model.getAll().map((task) => task.id),
    [2],
  );
});
