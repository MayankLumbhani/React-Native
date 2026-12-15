import { getToken } from "../utils/token.js";

const API_URL = "http://192.168.1.67:5000/api/auth";

export const apiClient = async (endpoint,  options = {}) => {

    const token = await getToken();

    const response = await fetch(`${API_URL}${endpoint}`,{
        ...options,
        headers : {
            "Content-Type" : "application/json",
            ...options.headers,
            Authorization : `Bearer ${token}`,
        },
    });

    const data = await response.json();

    return {
        response,
        data
    }

}