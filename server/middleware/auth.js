import jwt from 'jsonwebtoken';
import User from '../models/user.js';

export const protect = async (req, res, next) => {
   const token = req.headers.authorization;
   if(!token){
    return res.json({success:false,message:"not authorized"})
}
try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded); // ✅ token content पाहा
    req.user = await User.findById(decoded.id).select('-password');
    console.log("User found:", req.user);   // ✅ user DB मध्ये आहे का ते पाहा
    next();
} catch (error) {
    console.error("Protect error:", error.message);
    return res.status(401).json({ success: false, message: "not authorized" });
}

}
