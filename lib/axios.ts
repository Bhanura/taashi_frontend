import axios from "axios";

// Create a pre-configured instance of axios
const api = axios.create({
    // This ponits to running FastAPI server
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
    headers: {
        'Content-Type' : 'application/json',
    } ,
})

api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("taashi_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } return config;

}, (error) => {
    return Promise.reject(error);
});

export default api;