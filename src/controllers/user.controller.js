import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/error.util.js";
import UserModel from "../schema/user.schema.js";
import cloudinary from "cloudinary";
import fs from "fs/promises";
import sendMail from "../utils/mail.util.js";

const cookieOptions = {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: true,
};

export const userRegistrationController = async (req, res, next) => {
    try {
        const { name, email, phone, password } = req.body;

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
            phone,
        });

        if (req.file) {
            try {
                const result = await cloudinary.v2.uploader.upload(req.file.path, {
                    folder: "lms",
                    height: 250,
                    width: 250,
                    crop: "fill",
                    gravity: "faces",
                });

                if (result) {
                    if (user.avatar) {
                        user.avatar.public_id = result.public_id;
                        user.avatar.secure_url = result.secure_url;
                    }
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

        const otp = Math.floor(Math.random() * 900000 + 100000)

        // The user is already saved, so a mail failure should not fail the registration
        try {
            await sendMail(
                user.email,
                `<p>Hello,</p>
                <p>Welcome to Coding Age! Your account has been registered successfully.</p>
                <p>You can now log in and start learning.</p>
                <p>Your otp is: ${otp}</p>
                <p>If you did not create this account, please contact our support team.</p>`,
                "Welcome to Coding Age - Registration Successful",
            );
        } catch (error) {
            console.error("Failed to send welcome email:", error.message);
        }

        return res.status(StatusCodes.CREATED).json({
            success: true,
            message: "User registered successfully",
            data: user,
        });
    } catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    } finally {
            fs.rm(`uploads/${req.file.filename}`)
        }
    }

export const userLoginController = async (req, res, next) => {
    const { email, password } = req.body;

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

export const userLogoutController = async (req, res, next) => {
    res.clearCookie("token");
    return res.status(StatusCodes.OK).json({
        success: true,
        message: "Logout successfully",
    });
};

export const getUserDetailsController = async(req, res, next) => {
    const userId = req.user._id;

    const user = await UserModel.findById({ _id: userId });

    if (!user) {
        return next(new AppError("Failed to fetch details", StatusCodes.BAD_REQUEST));
    }

    return res.status(StatusCodes.OK).json({
        success: true,
        message: "user details fetched successfully",
        data: {
            user
        }
    })
}
