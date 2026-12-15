import app from "./app.js";
import connectToDatabase from "./config/database.js";

const PORT = process.env.PORT; // getting value from .env

app.listen(PORT, async () => {
    await connectToDatabase();
    console.log(`App is running ${PORT}`);
});
