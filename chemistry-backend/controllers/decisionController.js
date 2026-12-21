
const db = require("../config/firebase");
const { hashToken } = require("../utils/tokenUtils");
const { FieldValue } = require("firebase-admin/firestore");
const sendEmail = require("../services/emailService");

// Safely escape HTML content
const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));

// Reusable branded page layout
const renderPage = (title, content) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#0A1D37">
    <title>${escapeHTML(title)} | Catalyst Chemistry Centre</title>

    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            min-height: 100vh;
            background: #F1F5FA;
            font-family: Arial, Helvetica, sans-serif;
            color: #17304F;
            display: flex;
            flex-direction: column;
        }

        .top-bar {
            background: #0A1D37;
            padding: 22px 7%;
            border-bottom: 3px solid #65B985;
        }

        .brand {
            color: white;
            font-size: 20px;
            font-weight: 700;
            letter-spacing: 1.5px;
        }

        .brand span {
            display: block;
            color: #A8DDB5;
            font-size: 10px;
            letter-spacing: 4px;
            margin-top: 5px;
            font-weight: 500;
        }

        main {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 45px 18px;
        }

        .card {
            background: white;
            width: 100%;
            max-width: 530px;
            padding: 45px 42px;
            border-radius: 15px;
            box-shadow: 0 12px 40px rgba(10, 29, 55, 0.08);
            text-align: center;
        }

        .icon {
            width: 66px;
            height: 66px;
            border-radius: 50%;
            background: #E9F6ED;
            color: #16834A;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 30px;
            font-weight: bold;
            margin: 0 auto 24px;
        }

        .eyebrow {
            color: #16834A;
            font-size: 11px;
            font-weight: bold;
            letter-spacing: 2.5px;
            margin-bottom: 12px;
        }

        h1 {
            color: #0A1D37;
            font-size: 27px;
            margin-bottom: 14px;
            line-height: 1.3;
        }

        .description {
            color: #64748B;
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 28px;
        }

        .student-details {
            background: #F5F8FC;
            border: 1px solid #E5EBF2;
            border-radius: 10px;
            padding: 20px;
            text-align: left;
            margin-bottom: 27px;
        }

        .detail {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            padding: 10px 0;
            border-bottom: 1px solid #E5EBF2;
            font-size: 13px;
        }

        .detail:last-child {
            border-bottom: none;
        }

        .detail-label {
            color: #718096;
        }

        .detail-value {
            color: #17304F;
            font-weight: 600;
            text-align: right;
            overflow-wrap: anywhere;
        }

        .decision-question {
            color: #17304F;
            font-size: 15px;
            font-weight: 600;
            margin-bottom: 20px;
        }

        .button {
            display: block;
            width: 100%;
            padding: 15px 20px;
            border: none;
            border-radius: 7px;
            color: white;
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
            text-decoration: none;
            transition: 0.2s ease;
        }

        .accept-button {
            background: #16834A;
        }

        .accept-button:hover {
            background: #106B3B;
            transform: translateY(-1px);
        }

        .reject-button {
            background: #B42318;
        }

        .reject-button:hover {
            background: #941B13;
            transform: translateY(-1px);
        }

        .secondary-text {
            color: #94A3B8;
            font-size: 12px;
            line-height: 1.6;
            margin-top: 22px;
        }

        footer {
            text-align: center;
            padding: 20px;
            color: #8492A6;
            font-size: 11px;
        }

        @media (max-width: 480px) {
            .card {
                padding: 35px 23px;
            }

            h1 {
                font-size: 23px;
            }

            .detail {
                flex-direction: column;
                gap: 5px;
            }

            .detail-value {
                text-align: left;
            }
        }
    </style>
</head>

<body>
    <header class="top-bar">
        <div class="brand">
            CATALYST
            <span>CHEMISTRY CENTRE</span>
        </div>
    </header>

    <main>
        ${content}
    </main>

    <footer>
        &copy; ${new Date().getFullYear()} Catalyst Chemistry Centre.
        All rights reserved.
    </footer>
</body>
</html>
`;

// Display confirmation page
const showDecisionPage = async (req, res) => {
    try {
        const { token } = req.params;
        const { action } = req.query;

        if (!token || !["accept", "reject"].includes(action)) {
            return res.status(400).send(
                renderPage("Invalid Link", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Invalid Decision Link</h1>
                        <p class="description">
                            This link is invalid. Please check the email
                            you received and try again.
                        </p>
                    </section>
                `)
            );
        }

        const hashedToken = hashToken(token);

        const snapshot = await db
            .collection("enrollments")
            .where("approvalToken", "==", hashedToken)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).send(
                renderPage("Link Unavailable", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Link Unavailable</h1>
                        <p class="description">
                            This decision link is invalid or has already
                            been used.
                        </p>
                    </section>
                `)
            );
        }

        const enrollment = snapshot.docs[0].data();

        if (enrollment.status !== "PENDING") {
            return res.status(409).send(
                renderPage("Already Processed", `
                    <section class="card">
                        <div class="icon">✓</div>
                        <h1>Application Already Processed</h1>
                        <p class="description">
                            A decision has already been recorded for
                            this application.
                        </p>
                    </section>
                `)
            );
        }

        if (
            !enrollment.tokenExpiry ||
            enrollment.tokenExpiry.toDate() <= new Date()
        ) {
            return res.status(410).send(
                renderPage("Link Expired", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Decision Link Expired</h1>
                        <p class="description">
                            This approval link is no longer valid.
                            Please request a new review link.
                        </p>
                    </section>
                `)
            );
        }

        const isAccept = action === "accept";
        const decisionText = isAccept ? "Accept" : "Reject";

        const content = `
            <section class="card">
                <div class="icon">${isAccept ? "✓" : "!"}</div>

                <p class="eyebrow">APPLICATION REVIEW</p>

                <h1>Confirm Your Decision</h1>

                <p class="description">
                    Please review the student details below before
                    confirming your decision.
                </p>

                <div class="student-details">
                    <div class="detail">
                        <span class="detail-label">Student Name</span>
                        <span class="detail-value">
                            ${escapeHTML(enrollment.studentName)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">School</span>
                        <span class="detail-value">
                            ${escapeHTML(enrollment.schoolName)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Email</span>
                        <span class="detail-value">
                            ${escapeHTML(enrollment.email)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Class</span>
                        <span class="detail-value">
                            ${escapeHTML(enrollment.className)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Current Status</span>
                        <span class="detail-value">PENDING</span>
                    </div>
                </div>

                <p class="decision-question">
                    Are you sure you want to ${decisionText.toLowerCase()}
                    this application?
                </p>

                <form method="POST"
                    action="/api/enrollments/confirm-decision">

                    <input type="hidden" name="token"
                        value="${escapeHTML(token)}">

                    <input type="hidden" name="action"
                        value="${action}">

                    <button type="submit"
                        class="button ${isAccept ? "accept-button" : "reject-button"}">
                        Confirm ${decisionText} Application
                    </button>
                </form>

                <p class="secondary-text">
                    This action will update the application status
                    and notify the student by email.
                </p>
            </section>
        `;

        return res.send(
            renderPage("Confirm Enrollment Decision", content)
        );

    } catch (error) {
        console.error("Decision page error:", error);

        return res.status(500).send(
            renderPage("Something Went Wrong", `
                <section class="card">
                    <div class="icon">!</div>
                    <h1>Something Went Wrong</h1>
                    <p class="description">
                        We couldn't load this application.
                        Please try again later.
                    </p>
                </section>
            `)
        );
    }
};

// Process the teacher's decision
const confirmDecision = async (req, res) => {
    try {
        const { token, action } = req.body;

        if (
            typeof token !== "string" ||
            !["accept", "reject"].includes(action)
        ) {
            return res.status(400).send(
                renderPage("Invalid Request", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Invalid Request</h1>
                        <p class="description">
                            The decision request is invalid.
                        </p>
                    </section>
                `)
            );
        }

        const hashedToken = hashToken(token);

        const snapshot = await db
            .collection("enrollments")
            .where("approvalToken", "==", hashedToken)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).send(
                renderPage("Link Unavailable", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Link Unavailable</h1>
                        <p class="description">
                            This link is invalid or has already been used.
                        </p>
                    </section>
                `)
            );
        }

        const docRef = snapshot.docs[0].ref;

        // Process decision atomically
        const result = await db.runTransaction(async (transaction) => {
            const doc = await transaction.get(docRef);

            if (!doc.exists) {
                throw new Error("APPLICATION_NOT_FOUND");
            }

            const enrollment = doc.data();

            if (
                enrollment.status !== "PENDING" ||
                enrollment.approvalToken !== hashedToken
            ) {
                throw new Error("ALREADY_PROCESSED");
            }

            if (
                !enrollment.tokenExpiry ||
                enrollment.tokenExpiry.toDate() <= new Date()
            ) {
                throw new Error("TOKEN_EXPIRED");
            }

            const newStatus =
                action === "accept" ? "ACCEPTED" : "REJECTED";

            transaction.update(docRef, {
                status: newStatus,
                decision: action,
                decisionAt: FieldValue.serverTimestamp(),
                approvalToken: null,
                tokenExpiry: null
            });

            return {
                ...enrollment,
                status: newStatus
            };
        });


        // Notify student
        const accepted = result.status === "ACCEPTED";

        const subject = accepted
            ? "Welcome to Catalyst Chemistry Centre - Enrollment Accepted"
            : "Chemistry Class Enrollment Update";

        const message = accepted
            ? "Congratulations! Your enrollment application has been accepted. We are delighted to welcome you to Catalyst Chemistry Centre."
            : "We regret to inform you that your enrollment application was not accepted.";

        let studentEmailSent = false;

        try {
            const emailHTML = accepted
                ? `
            <div style="margin:0;padding:35px 15px;background:#F1F5FA;font-family:Arial,sans-serif;color:#17304F;">
                <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">

                    <div style="background:#0A1D37;padding:30px;text-align:center;border-bottom:4px solid #65B985;">
                        <h1 style="color:white;margin:0;">CATALYST</h1>
                        <p style="color:#A8DDB5;letter-spacing:4px;margin:7px 0 0;font-size:12px;">CHEMISTRY CENTRE</p>
                    </div>

                    <div style="padding:35px 30px;">
                        <h2 style="color:#16834A;">Enrollment Confirmed!</h2>

                        <p>Dear ${escapeHTML(result.studentName)},</p>

                        <p>Congratulations! Your enrollment application has been accepted. We are delighted to welcome you to Catalyst Chemistry Centre.</p>

                        <div style="background:#E9F6ED;padding:15px;border-radius:8px;margin:25px 0;">
                            <strong style="color:#16834A;">ENROLLMENT STATUS: ACCEPTED</strong>
                        </div>

                        <h3>Your Class Details</h3>

                        <div style="border:1px solid #E5EBF2;border-radius:9px;padding:18px;line-height:2;">
                            <p><strong>Class:</strong> A/L Chemistry Class</p>
                            <p><strong>Venue:</strong> Techzone, near Rubins Hospital</p>
                            <p><strong>Date:</strong> 6th January 2027</p>
                            <p><strong>Time:</strong> 6:00 PM</p>
                        </div>

                        <p>Please arrive a little early for your class. We look forward to seeing you!</p>

                        <p>Best regards,<br><strong>Catalyst Chemistry Centre</strong></p>
                    </div>
                </div>
            </div>
        `
                : `
            <div style="margin:0;padding:35px 15px;background:#F1F5FA;font-family:Arial,sans-serif;color:#17304F;">
                <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">

                    <div style="background:#0A1D37;padding:30px;text-align:center;border-bottom:4px solid #B42318;">
                        <h1 style="color:white;margin:0;">CATALYST</h1>
                        <p style="color:#A8DDB5;letter-spacing:4px;margin:7px 0 0;font-size:12px;">CHEMISTRY CENTRE</p>
                    </div>

                    <div style="padding:35px 30px;">
                        <h2 style="color:#B42318;">Enrollment Application Update</h2>

                        <p>Dear ${escapeHTML(result.studentName)},</p>

                        <p>Thank you for your interest in joining Catalyst Chemistry Centre and for submitting your enrollment application.</p>

                        <div style="background:#FDECEC;padding:15px;border-radius:8px;margin:25px 0;">
                            <strong style="color:#B42318;">ENROLLMENT STATUS: NOT ACCEPTED</strong>
                        </div>

                        <p>We regret to inform you that your enrollment application has not been accepted at this time.</p>

                        <p>Thank you for considering Catalyst Chemistry Centre. We appreciate your interest and wish you all the best in your academic journey.</p>

                        <p>Best regards,<br><strong>Catalyst Chemistry Centre</strong></p>
                    </div>
                </div>
            </div>
        `;

            await sendEmail(
                result.email,
                subject,
                emailHTML
            );

            studentEmailSent = true;

        } catch (emailError) {
            console.error("Student notification failed:", emailError);
        }




        const successContent = `
            <section class="card">
                <div class="icon">${accepted ? "✓" : "!"}</div>

                <p class="eyebrow">DECISION RECORDED</p>

                <h1>
                    ${accepted ? "Application Accepted!" : "Application Rejected"}
                </h1>

                <p class="description">
                    The enrollment decision for
                    <strong>${escapeHTML(result.studentName)}</strong>
                    has been successfully recorded.
                </p>

                <div class="student-details">
                    <div class="detail">
                        <span class="detail-label">Student</span>
                        <span class="detail-value">
                            ${escapeHTML(result.studentName)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Class</span>
                        <span class="detail-value">
                            ${escapeHTML(result.className)}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Application Status</span>
                        <span class="detail-value">
                            ${result.status}
                        </span>
                    </div>

                    <div class="detail">
                        <span class="detail-label">Student Email</span>
                        <span class="detail-value">
                            ${studentEmailSent ? "Notification sent" : "Notification failed"}
                        </span>
                    </div>
                </div>

                <p class="description">
                    ${studentEmailSent
                ? "The student has been notified by email."
                : "The decision was saved, but the student email could not be sent. Please arrange to notify the student."}
                </p>
            </section>
        `;

        return res.status(200).send(
            renderPage("Decision Recorded", successContent)
        );

    } catch (error) {
        console.error("Decision processing error:", error);

        if (error.message === "TOKEN_EXPIRED") {
            return res.status(410).send(
                renderPage("Link Expired", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Decision Link Expired</h1>
                        <p class="description">
                            This decision link has expired.
                        </p>
                    </section>
                `)
            );
        }

        if (error.message === "ALREADY_PROCESSED") {
            return res.status(409).send(
                renderPage("Already Processed", `
                    <section class="card">
                        <div class="icon">✓</div>
                        <h1>Already Processed</h1>
                        <p class="description">
                            This application has already received a decision.
                        </p>
                    </section>
                `)
            );
        }

        if (error.message === "APPLICATION_NOT_FOUND") {
            return res.status(404).send(
                renderPage("Application Not Found", `
                    <section class="card">
                        <div class="icon">!</div>
                        <h1>Application Not Found</h1>
                        <p class="description">
                            We couldn't find this enrollment application.
                        </p>
                    </section>
                `)
            );
        }

        return res.status(500).send(
            renderPage("Processing Error", `
                <section class="card">
                    <div class="icon">!</div>
                    <h1>Unable to Process Decision</h1>
                    <p class="description">
                        Something went wrong while processing this decision.
                        Please try again later.
                    </p>
                </section>
            `)
        );
    }
};

module.exports = {
    showDecisionPage,
    confirmDecision
};
