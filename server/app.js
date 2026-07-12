// ===========================================
// IMPORT REQUIRED PACKAGES
// ===========================================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

// ===========================================
// IMPORT DATABASE CONNECTION
// ===========================================

const connectDB = require("./config/db");

// ===========================================
// IMPORT ROUTES
// ===========================================

const authRoutes = require("./routes/authRoutes");

// ===========================================
// CONFIGURE ENVIRONMENT VARIABLES
// ===========================================

dotenv.config();

// ===========================================
// CONNECT TO DATABASE
// ===========================================

connectDB();

// ===========================================
// INITIALIZE EXPRESS APP
// ===========================================

const app = express();

// ===========================================
// MIDDLEWARE
// ===========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// ===========================================
// HOME ROUTE
// ===========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 Welcome to NAIVEDYAM Backend API"
    });
});

// ===========================================
// API ROUTES
// ===========================================

app.use("/api/auth", authRoutes);

// ===========================================
// 404 ROUTE
// ===========================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// ===========================================
// START SERVER
// ===========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server Running on http://localhost:${PORT}`);
});