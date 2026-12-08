import app from './app.js';
import databaseConnection from './config/database.js';

const PORT = process.env.PORT  // brings the value from .env

app.listen(PORT, async () => {
    await databaseConnection()
    console.log(`App is running on ${PORT}`);
});
