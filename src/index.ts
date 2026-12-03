import app from "./app.js";
import databaseConnection from "./config/database.js";
import { env } from "./utils/variable.js";

app.listen(env.PORT, async () => {
    await databaseConnection()
    console.log(`App is running on ${env.PORT}`)
})