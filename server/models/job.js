
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },
        location: {
            type: String,
            trim: true
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            trim: true
        },
        notes: {
            type: String,
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
