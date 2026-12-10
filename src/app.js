import express from 'express';
import { config } from 'dotenv';
import userRouter from './routers/user.router.js';
config();

const app = express();

app.use(express.json());

app.use("/api/v1/user", userRouter)

export default app;
