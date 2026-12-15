import mongoose from "mongoose";
import { MONGO_URI } from "./env.js";

const connectDB = async () => {

    try{
        await mongoose.connect(MONGO_URI);
        console.log("MOngodb connected successfully");
    }
    catch(error){
        console.log("Mongodb connection failed : ", error);
        return;
    }
    
}

export default connectDB;