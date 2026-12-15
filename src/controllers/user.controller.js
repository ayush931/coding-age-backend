import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/error.util.js";
import UserModel from "../schema/user.schema.js";

const cookieOptions = {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: true,
};

export const userRegistrationController = async (req, res, next) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return next(new AppError("All fields are required", StatusCodes.BAD_REQUEST));
        }

        const checkUser = await UserModel.findOne({ email });

        if (checkUser) {
            return next(
                new AppError("User already registered, Please login", StatusCodes.BAD_REQUEST),
            );
        }

        const user = new UserModel({
            name,
            email,
            password,
            phone
        });

        if (!user) {
            return next(new AppError("Failed to create new user", StatusCodes.BAD_REQUEST));
        }

        const token = await user.generateJWTToken();
        res.cookie("token", token, cookieOptions);

        user.password = "";

        await user.save();

        return res.status(StatusCodes.CREATED).json({
            success: true,
            message: "User registered successfully",
            data: user,
        });
    } catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
};

export const userLoginController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const { token } = req.cookies;

        if (token) {
            return next(new AppError("Already loggedin, Logout first.", StatusCodes.BAD_REQUEST));
        }

        if (!email || !password) {
            return next(new AppError("All fields are required", StatusCodes.BAD_REQUEST));
        }

        const user = await UserModel.findOne({ email }).select("+password");
        if (!user) {
            return next(new AppError("user not found, Please register", StatusCodes.BAD_REQUEST));
        }

        const matchPassword = await user.comparePassword(password);

        if (!matchPassword) {
            return next(new AppError("Invalid Password", StatusCodes.BAD_REQUEST));
        }

        const loginToken = await user.generateJWTToken();
        res.cookie("token", loginToken, cookieOptions);

        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Login successfull",
            data: user,
        });

    } catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
};

export const userLogoutController = async (req, res, next) => {
    try {
        res.clearCookie('token');
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Logout successfully",
        });
    } catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
}