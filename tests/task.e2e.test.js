import "dotenv/config";
import request from "supertest";
import mongoose from "mongoose";
import express from "express";
import taskRoutes from "../src/task/routes/task.routes.js";
import { taskModel } from "../src/task/model/taskModel.js";

const app = express();
app.use(express.json());
app.use("/tasks", taskRoutes);

//**COnfigurar la base de datos de prueba */
beforeAll(async () => {
  await mongoose.connect(
    `${process.env.MONGO_URI}/${process.env.DATABASE_NAME_TEST}`
  );
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("TARK API", () => {
  let taskId;

  it("POST/task - Se debe crear una nueva tarea", async () => {
    const res = await request(app).post("/tasks").send({
      title: "tarea2",
      description: "descripcion2",
      status: "pendiente",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.title).toBe("tarea2");
    expect(res.body.data.description).toBe("descripcion2");
    expect(res.body.data.status).toBe("pendiente");

    taskId = res.body.data._id;
  });
  it("GET / tasks - se deben listar las tareas o un arreglo vacio", async () => {
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
    it("GET / tasks/:id - se deben listar la tarea por id", async () => {
    const res = await request(app).get(`/tasks/${taskId}`);
    expect(res.statusCode).toBe(200);
  });
    it("PUT/task/:id - Se debe actualizar la tarea", async () => {
    const res = await request(app).put(`/tasks/${taskId}`).send({
      status: "completada",
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.status).toBe("completada");


  });
      it("DELETE/task/:id - Se debe eliminar la tarea", async () => {
    const res = await request(app).delete(`/tasks/${taskId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Tarea eliminada");

  });
});
