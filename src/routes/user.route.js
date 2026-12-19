import { Router } from "express";
import {
    getUserDetailsController,
    updateUserDetailsController,
    userLoginController,
    userLogoutController,
    userRegistrationController,
} from "../controllers/user.controller.js";
import upload from "../middlewares/multer.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.post("/register", upload.single("avatar"), userRegistrationController);
userRouter.post("/login", userLoginController);
userRouter.post("/logout", authMiddleware, userLogoutController);
userRouter.get("/me", authMiddleware, getUserDetailsController);
userRouter.put("/update", authMiddleware, upload.single("avatar"), updateUserDetailsController);

export default userRouter;
