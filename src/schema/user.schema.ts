import { model, Schema } from "mongoose";

export const userSchema = new Schema({
    // mongodb by itself creates a unique id "_id" for each of the data
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minLength: [3, "Atleast 3 characters is required"],
        maxLength: [128, "Not more than 128 characters is required"],
    },
    email: {
        type: String,
        unique: true,
        trim: true,
        lowercase: true,
        required: [true, "Email is required"],
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email"]
    },
    password: {
        type: String,
        trim: true,
        required: [true, "Password is required"],
        minLength: [8, "Atleast 8 characters is required"],
        maxLength: [128, "Not more than 128 characters is required"],
        select: false
    },
    phone: {
        type: String,
        required: false,
        match: [/^[0-9]{10}$/, 'Phone number must be exactly 10 digits'],
        trim: true
    },
    avatar: {
        public_id: String,
        secure_url: String
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    forgotPasswordToken: String,
    forgotPasswordExpiry: String,
    subscription: {
        id: String,
        status: String
    }
}, {
    timestamps: true  // createdAt and updatedAt
})

export const UserModel = model("User", userSchema)