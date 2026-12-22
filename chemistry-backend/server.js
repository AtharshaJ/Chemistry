
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Import routes
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const questionRoutes = require("./routes/questionRoutes");

// Home route
app.get("/", (req, res) => {
    res.send("Chemistry Backend is running!");
});

// Firebase test
const db = require("./config/firebase");

app.get("/test-firebase", async (req, res) => {
    try {
        await db.listCollections();

        res.status(200).json({
            success: true,
            message: "Firebase Firestore connected successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Firebase connection failed."
        });
    }
});

// API routes
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/questions", questionRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
