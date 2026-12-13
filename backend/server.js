const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const projectRoutes = require("./routes/projectRoutes");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

console.log("SERVER FILE LOADED");

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

// ==========================================
// ROUTES
// ==========================================

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/projects",
    projectRoutes
);

app.use(
    "/api/dashboard",
    dashboardRoutes
);

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
    res.json({
        message: "Government Fund Blockchain API is running!",
        status: "OK"
    });
});

// ==========================================
// COMPLETE API ROUTES
// ==========================================

// GET - Browser testing
app.get("/complete", (req, res) => {
    res.status(200).json({
        message: "Complete endpoint is working!",
        status: "OK"
    });
});

// POST - API testing
app.post("/complete", (req, res) => {
    res.status(200).json({
        message: "Request completed successfully",
        status: "OK"
    });
});

   // ==========================================
// COMPLETE API ROUTE
// ==========================================

app.post("/complete", (req, res) => {
    res.status(200).json({
        message: "Request completed successfully",
        status: "OK"
    });
});


// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(
            PORT,
            "0.0.0.0",
            () => {
                console.log(
                    `Server running on port ${PORT}`
                );
            }
        );
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:"
        );

        console.error(
            error.message
        );

        process.exit(1);
    });


 