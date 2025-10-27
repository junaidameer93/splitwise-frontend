import axios from "axios";

const API = axios.create({
    baseURL: "/api/v1/", // Use proxy from vite.config.js
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true 
})


export default API;