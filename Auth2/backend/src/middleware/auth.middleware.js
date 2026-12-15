import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export const authMiddleware = ( req, res, next ) => {

    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message : "Authorization token is required"
        });
    }
    console.log("Authorization", authHeader);

    const token = authHeader.split(" ")[1];
    console.log("token", token);

    try{

        const decoded = jwt.verify(token, JWT_SECRET);
        console.log(decoded);

        req.userId = decoded.userId;
        next();

    }
    catch(error){
        return res.status(401).json({
            message : "Invalid or expired  token"
        });
    }


}