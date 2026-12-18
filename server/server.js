
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

// Load environment variables from server/.env
require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const jobRoutes = require("./routes/jobRoutes");

const app = express();

// Request logging
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/jobs", jobRoutes);

// Test route
app.get("/test", (req, res) => {
    res.send("TEST SUCCESS");
});

// Home route
app.get("/", (req, res) => {
    res.send("JobTrack Backend is Running!");
});

// Check MongoDB configuration
if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is missing. Check server/.env");
    process.exit(1);
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    });
