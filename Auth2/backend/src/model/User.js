import mongoose, { mongo } from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        userName : {
            type : String,
            required : true
        },
        email : {
            type : String,
            required : true,
            unique : true
        },
        password : {
            type : String,
            required : true
        }
    },
    {
        timestamps : true
    }
)

const User = mongoose.model('User', UserSchema);

export default User;