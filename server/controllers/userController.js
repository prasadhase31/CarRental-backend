import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Generate JWT Token
const generateToken = (userId) => {
    const payload={id:userId};
    return jwt.sign(payload, process.env.JWT_SECRET);
}

// Register User
export const registerUser = async (req, res) => {
    console.log("Request Body:", req.body);

    try {
        const { name, email, password } = req.body;

        // Validate fields
        if (!name || !email || password.length < 8) {
            return res.json({ success: false, message: "Fill all fields and password must be at least 8 characters" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "User already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = await User.create({ name, email, password: hashedPassword });

        // Generate token
        const token = generateToken(user._id.toString());

        res.json({ success: true, token });
    } catch (error) {
        console.log( error.message);
        res.json({ success: false, message: error.message });
    }
}

// Login User
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.json({ success: false, message: "User not found" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        // Generate token
        const token = generateToken(existingUser._id.toString());

        res.json({ success: true, token });
    } catch (error) {
        console.log( error.message);
        res.json({ success: false, message: error.message });
    }
}

export const getUserData=async(req,res)=>{
    try {
        const {user}=req;
        res.json({success:true,user});
    } catch (error) {
 console.log( error.message);
        res.json({ success: false, message: error.message });
    }
};