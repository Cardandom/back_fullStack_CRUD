import { Router } from "express";
import { controllerCreateTask, controllerDeleteTask, controllerGetAllTask, controllerGetTaskById, controllerUpdateTask } from "../controller/task.controller.js";
import { validateSchema } from "../../middleware/validationSchemas.js";
import { createTaskSchema, updateTaskSchema } from "../validation/task.schema.validation.js";

const route = Router();

route.get("/", controllerGetAllTask)
route.get("/:id", controllerGetTaskById)
route.post("/", validateSchema(createTaskSchema),controllerCreateTask)
route.delete("/:id", controllerDeleteTask)
route.put("/:id", validateSchema(updateTaskSchema), controllerUpdateTask)

export default route
