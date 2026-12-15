import mongoose from "mongoose";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
    console.log("DATABASE_URL is required");
    process.exit(1);
}

const connectToDatabase = async () => {
    try {
        const { connection } = await mongoose.connect(DATABASE_URL);

        if (connection) {
            console.log(`DB connected: ${connection.host}`);
        }
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

export default connectToDatabase;
