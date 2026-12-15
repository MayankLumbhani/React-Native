import { loginUser, registerUser } from "../service/auth.service.js";

export const register = async (req, res) => {

    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    try {
        const user = await registerUser({
            userName,
            email,
            password
        })

        return res.status(201).json({
            message : "User registrered successfully",
            "user" : user
        })
    }
    catch(error) {
        return res.status(400).json({
            message : error.message
        })
    }

}

export const login = async (req, res) => {

    const { email, password } = req.body;

    if(!email || !password){
        return res.status(400).json({
            message : "Email and password are required"
        });
    }

    try{
        const user = await loginUser({
            email,
            password
        });
        return res.status(200).json({
            message : "Login successfully",
            user : user
        })

    }
    catch(error){
        return res.status(400).json({
            message : error.message
        })
    }

}