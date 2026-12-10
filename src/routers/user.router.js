import { Router } from "express"
import { userRegistrationController } from "../controllers/user.controller.js"

const userRouter = Router()

userRouter.post("/register", userRegistrationController)

export default userRouter