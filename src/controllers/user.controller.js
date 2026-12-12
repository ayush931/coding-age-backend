import UserModel from "../schemas/user.schema.js";
import { StatusCodes } from "http-status-codes";

export const userRegistrationController = async (req, res) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            success: false,
            message: 'All fields are required'
        })
    }

    const checkUser = await UserModel.findOne({ email });

    if (checkUser) {
        return res.status(400).json({
            message: "user already exists, Please login"
        })
    }

    const newUser = await UserModel.create({
        name: name,
        email: email,
        password: password,
        phone: phone
    })

    if (!newUser) {
        return 
    }

    await newUser.save()

    return res.status(StatusCodes.CREATED).json({
        message: "User created successfully",
        data: newUser
    })
}