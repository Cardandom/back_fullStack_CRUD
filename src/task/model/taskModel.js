import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const taskSchema = new Schema({
    title:{
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
        default: null
    },
    status: {
        type: String,
        enum: ["pendiente","completada"],
        default: "pendiente"
    }
},
{
    timestamps: true
});

export const taskModel = model("task", taskSchema);