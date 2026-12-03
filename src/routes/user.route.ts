import { Router } from "express";
import { userRegistrationController } from "../controllers/user.controller.js";

const userRoute = Router()

userRoute.get("/register", userRegistrationController)

export default userRoute;