import { response } from "../../helpers/response.js";
import { taskModel } from "../model/taskModel.js";

//**Para listar todas las tareas en la base de datos */
export const getAllTask = async (req, res) => {
  try {
    const tasks = await taskModel.find().sort({ createdAt: -1 });
    return response(res, 200, true, tasks, "Lista de tareas");
  } catch (error) {
    return response(res, 500, false, null, error.message);
  }
};

//**Para crear una nueva tarea */

export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const newTask = new taskModel({
      title,
      description,
      status,
    });
    await newTask.save();
    return response(res, 201, true, newTask, "Tarea Creada");
  } catch (error) {
    return response(res, 500, false, null, error.message);
  }
};

//**servicio para listar tarea por id */

export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const taskFound = await taskModel.findById(id);
    if (!taskFound) {
      return response(res, 404, false, null, "Tarea no encontrada");
    }
    return response(res, 200, true, taskFound, "Tarea encontrada");
  } catch (error) {
    return response(res, 500, false, null, error.message);
  }
};

//**Servicio para eliminar una tarea */

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const taskFound = await taskModel.findById(id);

    if (!taskFound) {
      return response(res, 404, false, null, "Tarea no encontrada");
    }
    await taskFound.deleteOne();
    return response(res, 200, true, null, "Tarea eliminada");
  } catch (error) {
    return response(res, 500, false, null, error.message);
  }
};

//**Servicio para actualizar tarea */
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const taskFound = await taskModel.findById(id);
    if (!taskFound) {
      return response(res, 404, false, null, "Tarea no encontrada");
    }
    await taskFound.updateOne(req.body);

    const newData = {
      ...taskFound._doc,
      ...req.body
    }

    return response(res, 200, true, newData, "Tarea actualizada");
  } catch (error) {
    return response(res, 500, false, null, error.message);
  }
};