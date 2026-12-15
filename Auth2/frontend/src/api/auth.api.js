const API_URL = "http://192.168.1.67:5000/api/auth";
import { getToken } from "../utils/token.js";
import { apiClient } from "./client.js";

export const registerUser = async ({ userName, email, password }) => {

    const { data } = apiClient("/register",{
        method : "POST",
        body : JSON.stringify({
            username,
            email,
            password
        })
    })
    
    return data;

}

export const loginUser = async({ email, password }) => {

    console.log(email,  password)

    const { data } = await apiClient("/login", {
        method : "POST",
        body : JSON.stringify({
            email,
            password
        })
    });

    console.log("DATA",data)

    return data;

}

export const getProfile = async () => {

    const data = await apiClient("/profile");

    return data;

}