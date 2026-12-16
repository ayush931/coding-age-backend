import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/error.util.js";
import UserModel from "../schema/user.schema.js";
import cloudinary from "cloudinary";
import fs from "fs/promises";

const cookieOptions = {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: true,
};

export const userRegistrationController = async (req, res, next) => {
    const { name, email, phone, password } = req.body;

    const checkUser = await UserModel.findOne({ email });

    if (checkUser) {
        return next(new AppError("User already registered, Please login", StatusCodes.BAD_REQUEST));
    }

    const user = new UserModel({
        name,
        email,
        password,
        phone,
    });

    if (req.file) {
        try {
            const result = await cloudinary.v2.uploader.upload(req.file.path, {
                folder: "lms",
                height: 250,
                width: 250,
                crop: 'fill',
                gravity: 'faces'
            })

            if (result) {
                if (user.avatar) {
                    user.avatar.public_id = result.public_id;
                    user.avatar.secure_url = result.secure_url;
                }

                fs.rm(`uploads/${req.file.filename}`)
            }
        } catch (error) {
            return next(new AppError(error, StatusCodes.BAD_REQUEST));
        }
    }

    if (!user) {
        return next(new AppError("Failed to create new user", StatusCodes.BAD_REQUEST));
    }

    const token = await user.generateJWTToken();
    res.cookie("token", token, cookieOptions);

    await user.save();

    return res.status(StatusCodes.CREATED).json({
        success: true,
        message: "User registered successfully",
        data: user,
    });
};

export const userLoginController = async (req, res, next) => {
    const { email, password } = req.token;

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
};

export const userLogoutController = async (_req, res, _next) => {
    res.clearCookie("token");
    return res.status(StatusCodes.OK).json({
        success: true,
        message: "Logout successfully",
    });
};
