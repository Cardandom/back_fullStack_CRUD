import { createTask, deleteTask, getAllTask, getTaskById, updateTask } from "../service/task.service.js";

//** Controlador para obtener todas las tareas */

export const controllerGetAllTask = (req, res) => {
  return getAllTask(req, res);
};

//**Controlador para creador de tareas */
export const controllerCreateTask = (req, res) => {
  return createTask(req, res);
}

//**Controlador para obtener tarea por ID */
export const controllerGetTaskById = (req, res) => {
  return getTaskById(req, res);
}

//** Controlador para eliminar tareas */
export const controllerDeleteTask = (req, res) => {
  return deleteTask(req, res);
}

//** Controlador para actualizar tareas */
export const controllerUpdateTask = (req, res) => {
  return updateTask(req, res);
}