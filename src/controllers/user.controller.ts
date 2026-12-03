import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const userRegistrationController = async(req: Request, res: Response) => {
    return res.status(StatusCodes.OK).json({
        message: "User controller is running"
    })
}

export const userLoginController = async(req: Request, res: Response) => {
    return res.status(StatusCodes.OK).json({
        message: "Login controller is running"
    })
}