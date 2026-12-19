import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import userRouter from "./routes/user.route.js";
import courseRouter from "./routes/course.route.js";
import cors from "cors";
config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    }),
);

// Routes
// http://localhost:4000/api/v1/user/register
const apiRouter = express.Router();
apiRouter.use("/user", userRouter);
apiRouter.use("/course", courseRouter);

app.use("/api/v1", apiRouter);
app.use(errorMiddleware);

export default app;
