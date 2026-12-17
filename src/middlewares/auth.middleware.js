import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/error.util.js";
import jwt from "jsonwebtoken";

export const authMiddleware = async (req, _res, next) => {
    const { token } = req.cookies; // get the token from cookie

    if (!token) {
        return next(new AppError("Please login", StatusCodes.UNAUTHORIZED));
    }

    const userDetails = jwt.verify(token, process.env.JWT_SECRET); // verify.
    req.user = userDetails;

    next();
};