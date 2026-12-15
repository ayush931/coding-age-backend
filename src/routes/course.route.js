import { Router } from "express";
import { createNewCourseController } from "../controllers/course.controller.js";

const courseRouter = Router();

courseRouter.post("/create", createNewCourseController);

export default courseRouter;
