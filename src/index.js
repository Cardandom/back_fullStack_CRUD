process.loadEnvFile();

import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDb } from "./database/connect.js";

//conectarse a la base de datos
connectDb();

const app = express();

//setear puerto por donde se escucha servidor

app.set("Port", process.env.PORT);
app.use(morgan("dev"));
app.use(cors({origin: "*"}));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.listen(app.get("Port"), () => {
    console.log("servidor escuchando por el puerto", app.get("Port"));
});