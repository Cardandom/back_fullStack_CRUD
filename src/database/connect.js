import mongoose from "mongoose";

export const connectDb = async ()=> {
    try{
        const db = await mongoose.connect(`${process.env.MONGO_URI}/${process.env.DATABASE_NAME}`)
        console.log("base de datos conectada")
    } catch(error) {
        console.log(`error al conectar a la base de datos, ${error.message}`);
    };
};