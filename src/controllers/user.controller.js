import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/error.util.js";
import UserModel from "../schema/user.schema.js";
import { uploadAssetsToCloudinary } from "../utils/cloudinary.upload.util.js";
import sendMail from "../utils/mail.util.js";
import cloudinary from "cloudinary";
import fs from "fs/promises";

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

        try {
            if (req.file) {
                await uploadAssetsToCloudinary(user, req.file);
            }
        } catch (error) {
            return next(new AppError(error, StatusCodes.BAD_REQUEST));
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
        if (req.file?.path) {
            await fs.rm(req.file.path, { force: true });
        }
    }
}

export const userLoginController = async (req, res, next) => {
    try {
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
    }
    catch (error) {
         return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
};

export const userLogoutController = async (req, res, next) => {
    res.clearCookie("token");
    return res.status(StatusCodes.OK).json({
        success: true,
        message: "Logout successfully",
    });
};

export const getUserDetailsController = async (req, res, next) => {
    try {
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
    } catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
}

export const updateUserDetailsController = async (req, res, next) => {
    try {
        const updates = { ...req.body };
        const { _id } = req.user;   // middleware

        const user = await UserModel.findById(_id);
        console.log(user)

        if (!updates) {
            return next(new AppError("Provide data to update user", StatusCodes.BAD_REQUEST));
        }

        const updatedData = await UserModel.findByIdAndUpdate(
            _id,
            updates,
            {
                new: true, runValidators: true
            }
        )

        console.log(updatedData)

        if (!updatedData) {
            return next(new AppError("Failed to update the data", StatusCodes.BAD_REQUEST));
        }

        if (req.file) {
            if (user?.avatar.public_id) {
                await cloudinary.v2.uploader.destroy(user.avatar.public_id);
            }
            await uploadAssetsToCloudinary(updatedData, req.file);
        }

        await updatedData.save()

        return res.status(StatusCodes.OK).json({
            success: true,
            message: "User updated successfully",
            data: updatedData
        })
    }
    catch (error) {
        return next(new AppError(error, StatusCodes.INTERNAL_SERVER_ERROR));
    }
}