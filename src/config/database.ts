import mongoose from "mongoose";
import { env } from "../utils/variable.js";

if (!env.MONGO_URI) {
    console.log('Mongodb link is required');
    process.exit();
} 

async function databaseConnection() {
    const { connection } = await mongoose.connect(env.MONGO_URI)

    if (connection) {
        console.log(`DB connected: ${connection.host}`)
    }
    else {
        console.log("DB connection failed")
        process.exit();
    }
}

export default databaseConnection;