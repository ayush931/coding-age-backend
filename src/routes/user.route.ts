import { Router } from "express";
import { userLoginController, userRegistrationController } from "../controllers/user.controller.js";

const userRoute = Router()

userRoute.post("/register", userRegistrationController)
userRoute.post("/login", userLoginController)

export default userRoute;