import User from "../model/User.js"
import bcrypt from "bcrypt";

export const registerUser = async ({ userName, email, password }) => {

    const existingUser = await User.findOne({ email });

    if(existingUser) {
        throw new Error("User already exists");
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
        throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        throw new Error("Invalid email or password")
    }

    return user;

}