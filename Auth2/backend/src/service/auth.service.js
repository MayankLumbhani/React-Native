import User from "../model/User.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/jwt.js";

export const registerUser = async ({ userName, email, password }) => {

    const existingUser = await User.findOne({ email });

    if(existingUser){
        throw new Error("user already exists");
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({
        userName,
        email,
        password : hashPassword
    });

    await user.save();

    return user;

}

export const loginUser = async ({ email, password }) => {

    const user = await User.findOne({ email });

    if(!user){
        throw new Error("invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        throw new Error("Invalide email or password");
    }

    const token = generateToken(user._id);

    return {
        user,
        token
    };

}

export const getProfile = async(userId) => {

    const user = await User.findById(userId);

    if(!user){
        throw new Error("User not found");
    }

    return user;

}