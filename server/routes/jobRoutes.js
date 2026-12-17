
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Job = require("../models/job");

const allowedStatuses = [
    "Applied",
    "Assessment",
    "Interview",
    "Selected",
    "Rejected"
];

// Validate job data
const validateJob = (req, res, next) => {
    const { company, role, status } = req.body;

    if (typeof company !== "string" || !company.trim()) {
        return res.status(400).json({
            message: "Company name is required."
        });
    }

    if (typeof role !== "string" || !role.trim()) {
        return res.status(400).json({
            message: "Job role is required."
        });
    }

    if (
        status !== undefined &&
        !allowedStatuses.includes(status)
    ) {
        return res.status(400).json({
            message: "Invalid application status."
        });
    }

    req.body.company = company.trim();
    req.body.role = role.trim();

    next();
};

// Validate MongoDB ID
const validateId = (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid job ID."
        });
    }

    next();
};

// GET all jobs
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch job applications."
        });
    }
});

// POST a new job
router.post("/", validateJob, async (req, res) => {
    try {
        const job = await Job.create(req.body);

        res.status(201).json(job);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// PUT - Update an existing job
router.put("/:id", validateId, validateJob, async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found."
            });
        }

        res.json(job);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - Remove a job
router.delete("/:id", validateId, async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found."
            });
        }

        res.json({
            message: "Job deleted successfully."
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to delete job application."
        });
    }
});

module.exports = router;
