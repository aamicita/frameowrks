import { TaskModel } from "./model/TaskModel.js";
import { TaskView } from "./view/TaskView.js";
import { TaskController } from "./controller/TaskController.js";

new TaskController(new TaskModel(), new TaskView());
