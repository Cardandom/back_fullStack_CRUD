process.loadEnvFile();

import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDb } from "./database/connect.js";

//conectarse a la base de datos
connectDb();

//Importar rutas desde tasks
import taskRoutes from "./task/routes/task.routes.js"

const app = express();

//setear puerto por donde se escucha servidor

app.set("Port", process.env.PORT);
app.use(morgan("dev"));
app.use(cors({origin: "*"}));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

//**Usar endpoints */
app.use("/tasks", taskRoutes)

app.listen(app.get("Port"), () => {
    console.log("servidor escuchando por el puerto", app.get("Port"));
});