import express from 'express';
import { config } from 'dotenv';
import userRouter from './routers/user.router.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import cookieParser from 'cookie-parser';
config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/user", userRouter)

app.use(errorMiddleware)  // it will always in last line above export

export default app;
