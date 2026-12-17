const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jobRoutes = require("./routes/jobRoutes");
require("dotenv").config();

const app = express();
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);
app.get("/test", (req, res) => {
    res.send("TEST SUCCESS");
});

// Test API
app.get("/", (req, res) => {
    res.send("JobTrack Backend is Running!");
});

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
    });
