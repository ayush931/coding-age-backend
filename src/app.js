import express from 'express';
import { config } from 'dotenv';
import UserModel from './schemas/user.schema.js';
config();

const app = express();

app.use(express.json());

app.post("/register", async(req, res) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(400).json({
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

    await newUser.save()

    return res.status(200).json({
        message: "User created successfully",
        data: newUser
    })
})

export default app;
