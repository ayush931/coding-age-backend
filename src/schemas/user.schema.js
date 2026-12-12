import { model, Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const userSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minLength: [3, 'Atleast 3 characters is required'],
        maxLength: [128, 'Name cannot exceed more than 128 characters']
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Please provide a valid email address'
        ]
    },

    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters long'],
        maxLength: [128, 'Password cannot must be more than 128 characters long'],
        select: false // Prevents the password from being returned in database queries by default
    },

    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        match: [
            /^(?:\+91|91|0)?[6-9]\d{9}$/,
            'Please provide a valid 10-digit Indian phone number'
        ]
    },
    avatar: {
        public_id: String,
        secure_url: String,
    },

    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },

    forgotPasswordToken: String,
    forgotPasswordExpiry: String,
    subscription: {
        id: String,
        status: String
    }
}, {
    timestamps: true
})

userSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
})

userSchema.methods = {
    generateJwtToken: async function() {
        return jwt.sign({
            id: this._id,
            role: this.role,
            email: this.email
        }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRY
        })
    },

    comparePassword: async function(userPassword) {
        return await bcrypt.compare(userPassword, this.password)  // boolean
    },

    generatePasswordResetToken: async function() {
        const resetToken = crypto.randomBytes(32).toString('hex');
        this.forgotPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        this.forgotPasswordExpiry = Date.now() + 15 * 60 * 1000;  // 15 mins from the current time 
    }
}

const UserModel = model("User", userSchema);
export default UserModel;