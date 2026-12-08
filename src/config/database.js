import { connect } from "mongoose";

const DATABASE_URI = process.env.DATABASE_URI;

if (!DATABASE_URI) {
    console.log('DATABASE URI is required');
    process.exit();
}


async function databaseConnection() {
    try {
        const { connection } = await connect(DATABASE_URI);
    
        if (connection) {
            console.log(`DB connected: ${connection.host}`)
        }
    } catch (error) {
        console.log(error)
        process.exit();
    }
}

export default databaseConnection