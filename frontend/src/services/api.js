import axios from "axios";

const BASE_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";

console.log("API BASE URL:", BASE_URL);

const API = axios.create({
    baseURL: BASE_URL,
});

API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log(
            "API REQUEST:",
            config.method?.toUpperCase(),
            `${config.baseURL}${config.url}`
        );

        return config;
    },
    (error) => Promise.reject(error)
);

API.interceptors.response.use(
    (response) => response,

    (error) => {
        console.error("API ERROR");
        console.error(
            "URL:",
            error.config?.baseURL + error.config?.url
        );
        console.error(
            "STATUS:",
            error.response?.status
        );
        console.error(
            "DATA:",
            error.response?.data
        );

        if (
            error.response &&
            error.response.status === 401
        ) {
            localStorage.removeItem("token");
            localStorage.removeItem("userRole");
            localStorage.removeItem("username");
            localStorage.removeItem("isLoggedIn");

            if (
                window.location.pathname !== "/login"
            ) {
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    }
);

export default API;