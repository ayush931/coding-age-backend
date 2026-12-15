import { Router } from "express";
import { userLoginController, userLogoutController, userRegistrationController } from "../controllers/user.controller.js";

const userRouter = Router();

userRouter.post("/register", userRegistrationController);
userRouter.post("/login", userLoginController);
userRouter.post("/logout", userLogoutController);

export default userRouter;
