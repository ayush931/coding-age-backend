import UserModel from "../schemas/user.schema.js";
import { StatusCodes } from "http-status-codes";
import { CodingAgeError } from "../utils/error.util.js";

const cookieOptions = {
    maxAge: 7 * 24 * 60 * 60 * 1000, // millisecond
    httpOnly: true,
    secure: false
}

/**
 * TODO: 
 * 1. Upload profile photo
 * 2. Send otp in email
 */
export const userRegistrationController = async (req, res, next) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password || !phone) {
        return next(new CodingAgeError("All fields are required", StatusCodes.BAD_REQUEST))
    }

    const checkUser = await UserModel.findOne({ email });

    if (checkUser) {
        return next(new CodingAgeError("User already exists, Please login", StatusCodes.BAD_REQUEST))
    }

    const newUser = await UserModel.create({
        name: name,
        email: email,
        password: password,
        phone: phone
    })

    const token = newUser.generateJwtToken();  // generating the token

    if (!token) {
        return next(new CodingAgeError("Failed to generate token", StatusCodes.BAD_REQUEST))
    }

    res.cookie('token', token, cookieOptions);

    await newUser.save();

    return res.status(StatusCodes.CREATED).json({
        success: true,
        message: "User created successfully",
        data: newUser
    })
}

export const verifyOtpController = async (req, res, next) => {

}

export const userLoginController = async (req, res, next) => {
    const { email, password } = req.body;

    const { token } = req.cookies;

    if (token) {
        return next(new CodingAgeError("User already loggedin", StatusCodes.BAD_REQUEST));
    }
    
    if (!email || !password) {
        return next(new CodingAgeError("All fields are required", StatusCodes.BAD_REQUEST));
    }

    const user = await UserModel.findOne({ email }).select("+password");
    console.log(user)

    if (!user) {
        return next(new CodingAgeError("User not exists, Please register", StatusCodes.BAD_REQUEST));
    }

    const matchPassword = await user.comparePassword(password);

    if (!matchPassword) {
        return next(new CodingAgeError("Invalid Password", StatusCodes.BAD_REQUEST));
    }

    const loginToken = await user.generateJwtToken();  // generating the token

    res.cookie('token', loginToken, cookieOptions);

    return res.status(StatusCodes.CREATED).json({
        success: true,
        message: "LoggedIn successfully",
        data: user
    })
}


export const userLogoutController = async (req, res, next) => {
    res.clearCookie('token');
    return res.status(StatusCodes.CREATED).json({
        success: true,
        message: "Logout successfully",
    })
}

export const getUserDetailsController = async (req, res, next) => {

}

export const updateUserDetailsController = async (req, res, next) => {

}

export const forgotPasswordController = async (req, res, next) => {

}

export const verifyForgotPasswordOtpController = async (req, res, next) => {

}

export const resetUserPasswordController = async (req, res, next) => {

}

export const changeUserPasswordController = async (req, res, next) => {
    
}