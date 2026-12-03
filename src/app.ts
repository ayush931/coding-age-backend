import express, { type Express, type Request, type Response } from "express";
import { config } from "dotenv";
import morgan from "morgan";
import { StatusCodes } from "http-status-codes";
import userRoute from "./routes/user.route.js";
import errorMiddleware from "./middlewares/error.middleware.js";
config()

const app: Express = express()

app.use(express.json())
app.use(morgan('dev'))

app.get("/health", (req: Request, res: Response) => {
    return res.status(StatusCodes.OK).json({
        message: "Backend is healthy and running"
    })
})

// http://localhost:4000/api/v1
app.use("/api/v1/user", userRoute)

app.use(errorMiddleware)

export default app;