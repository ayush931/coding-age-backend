import express from "express";
import { config } from "dotenv"; // package, helps to talk with .env
import cookieParser from "cookie-parser";
import morgan from "morgan"; // shows the response on terminal
import { errorMiddleware } from "./middlewares/error.middleware.js";
import userRouter from "./routes/user.route.js";
import courseRouter from "./routes/course.route.js";
config();

const app = express(); // running the express
app.use(express.json()); // helps server to read and understand the json input
app.use(cookieParser()); // get the token from the cookie
app.use(morgan("dev"));

// Routes
// http://localhost:4000/api/v1/user/register
app.use("/api/v1/user", userRouter);
app.use("/api/v1/course", courseRouter);

app.use(errorMiddleware);
export default app;
