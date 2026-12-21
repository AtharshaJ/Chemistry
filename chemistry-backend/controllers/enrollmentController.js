const db = require("../config/firebase");
const { FieldValue } = require("firebase-admin/firestore");
const sendEmail = require("../services/emailService");

const { generateToken, hashToken } = require("../utils/tokenUtils");

// Prevent user-provided details from being interpreted as HTML
const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));


const submitEnrollment = async (req, res) => {
    try {
        const { studentName, schoolName, email, phone, className } = req.body;

        // Validate required fields
        if (
            typeof studentName !== "string" ||
            typeof schoolName !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof className !== "string" ||
            !studentName.trim() ||
            !schoolName.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !className.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Generate approval token FIRST
        const approvalToken = generateToken();
        const hashedToken = hashToken(approvalToken);

        // Token expiry: 24 hours
        const tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

        // Prepare enrollment data
        const enrollmentData = {
            studentName: studentName.trim(),
            schoolName: schoolName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            className: className.trim(),
            status: "PENDING",
            createdAt: FieldValue.serverTimestamp(),

            // Approval information
            approvalToken: hashedToken,
            tokenExpiry: tokenExpiry,
            decision: null
        };

        // Save application to Firestore
        const docRef = await db
            .collection("enrollments")
            .add(enrollmentData);

        console.log("Enrollment saved:", docRef.id);

        // Prepare teacher notification
        const emailSubject = "New Chemistry Class Enrollment Application";

        const approvalURL = `${process.env.BACKEND_URL}/api/enrollments/decision/${approvalToken}`;

        const emailHTML = `
            <h2>New Enrollment Application</h2>
            <p>A student has submitted an enrollment application.</p>

            <h3>Student Details</h3>
            <p><strong>Name:</strong> ${escapeHTML(enrollmentData.studentName)}</p>
            <p><strong>School:</strong> ${escapeHTML(enrollmentData.schoolName)}</p>
            <p><strong>Email:</strong> ${escapeHTML(enrollmentData.email)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(enrollmentData.phone)}</p>
            <p><strong>Class:</strong> ${escapeHTML(enrollmentData.className)}</p>

            <p><strong>Status:</strong> PENDING</p>
            <hr>

            <h3>Review Application</h3>

            <a href="${approvalURL}?action=accept"
               style="background-color:#16834A;color:white;padding:12px 24px;text-decoration:none;border-radius:5px;">
               Accept Application
            </a>

            &nbsp;&nbsp;

            <a href="${approvalURL}?action=reject"
               style="background-color:#B42318;color:white;padding:12px 24px;text-decoration:none;border-radius:5px;">
               Reject Application
            </a>

            <p style="margin-top:25px;color:#777;">
                These links expire after 24 hours.
            </p>
        `;

        // Send notification to teacher
        let notificationSent = false;

        try {
            await sendEmail(
                process.env.TR_EMAIL,
                emailSubject,
                emailHTML
            );

            notificationSent = true;
            console.log("Teacher notification sent successfully!");

        } catch (emailError) {
            console.error("Teacher notification failed:", emailError);
        }

        // Respond to frontend
        return res.status(201).json({
            success: true,
            message: notificationSent
                ? "Enrollment submitted successfully!"
                : "Enrollment saved, but the teacher notification could not be sent.",
            enrollmentId: docRef.id,
            notificationSent
        });

    } catch (error) {
        console.error("Enrollment submission error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit enrollment application."
        });
    }
};


module.exports = { submitEnrollment };