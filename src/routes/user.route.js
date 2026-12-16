import { Router } from "express";
import {
    userLoginController,
    userLogoutController,
    userRegistrationController,
} from "../controllers/user.controller.js";
import upload from "../middlewares/multer.middleware.js";

const userRouter = Router();

userRouter.post("/register", upload.single("avatar"), userRegistrationController);
userRouter.post("/login", userLoginController);
userRouter.post("/logout", userLogoutController);

export default userRouter;
