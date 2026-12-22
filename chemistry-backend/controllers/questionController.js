
const db = require("../config/firebase");
const { FieldValue } = require("firebase-admin/firestore");
const sendEmail = require("../services/emailService");
const { generateToken, hashToken } = require("../utils/tokenUtils");

// Escape HTML
const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

// Reusable branded HTML page
const renderPage = (title, content) => `
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(title)} | Catalyst Chemistry Centre</title>
</head>
<body style="margin:0;padding:35px 15px;background:#F1F5FA;font-family:Arial,sans-serif;color:#17304F;">

    <div style="max-width:650px;margin:auto;background:white;border-radius:12px;overflow:hidden;">

        <div style="background:#0A1D37;padding:25px;text-align:center;">
            <h1 style="color:white;margin:0;">CATALYST</h1>
            <p style="color:#A8DDB5;letter-spacing:3px;font-size:12px;">
                CHEMISTRY CENTRE
            </p>
        </div>

        <div style="padding:30px;">
            ${content}
        </div>

    </div>

</body>
</html>
`;

// Submit a student question
const submitQuestion = async (req, res) => {
    try {
        const { studentName, studentEmail, question } = req.body;

        if (
            typeof studentName !== "string" ||
            typeof studentEmail !== "string" ||
            typeof question !== "string" ||
            !studentName.trim() ||
            !studentEmail.trim() ||
            !question.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all fields."
            });
        }

        if (
            studentName.length > 100 ||
            studentEmail.length > 254 ||
            question.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        const email = studentEmail.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Generate secure reply token
        const replyToken = generateToken();
        const hashedToken = hashToken(replyToken);

        const tokenExpiry = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        );

        // Save question in Firestore
        const questionData = {
            studentName: studentName.trim(),
            studentEmail: email,
            question: question.trim(),

            answer: null,
            status: "PENDING",

            createdAt: FieldValue.serverTimestamp(),
            answeredAt: null,

            replyToken: hashedToken,
            replyTokenExpiry: tokenExpiry,

            teacherNotificationSent: false,
            answerEmailSent: false
        };

        const questionRef = await db
            .collection("questions")
            .add(questionData);

        // Backend reply page URL
        const backendURL = (
            process.env.BACKEND_URL || "http://localhost:5000"
        ).replace(/\/$/, "");

        const replyURL =
            `${backendURL}/api/questions/reply/${replyToken}`;

        const emailHTML = `
            <div style="margin:0;padding:30px 15px;background:#F1F5FA;font-family:Arial,sans-serif;color:#17304F;">
                <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">

                    <div style="background:#0A1D37;padding:25px;text-align:center;">
                        <h2 style="color:#ffffff;margin:0;">CATALYST</h2>
                        <p style="color:#A8DDB5;letter-spacing:3px;margin:7px 0 0;font-size:12px;">
                            CHEMISTRY CENTRE
                        </p>
                    </div>

                    <div style="padding:30px;">
                        <h2 style="color:#173E70;">New Student Question</h2>

                        <p>You have received a new question through the Ask Away section.</p>

                        <div style="background:#F1F5FA;padding:18px;border-radius:8px;line-height:1.8;">
                            <p><strong>Student:</strong> ${escapeHTML(studentName.trim())}</p>
                            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
                            <p><strong>Question:</strong></p>
                            <p style="white-space:pre-wrap;">${escapeHTML(question.trim())}</p>
                        </div>

                        <div style="text-align:center;margin:30px 0;">
                            <a href="${replyURL}"
                               style="display:inline-block;background:#173E70;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:7px;font-weight:bold;">
                                Reply to Question
                            </a>
                        </div>

                        <p style="font-size:13px;color:#68778A;">
                            This reply link expires after 24 hours and can only be used once.
                        </p>
                    </div>
                </div>
            </div>
        `;

        // Send notification to teacher
        let teacherNotificationSent = false;

        try {
            await sendEmail(
                process.env.TR_EMAIL,
                "New Student Question - Catalyst Chemistry Centre",
                emailHTML
            );

            teacherNotificationSent = true;

            await questionRef.update({
                teacherNotificationSent: true
            });

        } catch (emailError) {
            console.error("Teacher notification failed:", emailError);
        }

        return res.status(201).json({
            success: true,
            message: "Your question has been submitted successfully.",
            notificationSent: teacherNotificationSent
        });

    } catch (error) {
        console.error("Question submission error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit your question. Please try again."
        });
    }
};

// Display teacher reply page
const showReplyPage = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
            return res.status(400).send(
                renderPage("Invalid Link", `
                    <h2>Invalid Reply Link</h2>
                    <p>The reply link is invalid.</p>
                `)
            );
        }

        const hashedToken = hashToken(token);

        const snapshot = await db
            .collection("questions")
            .where("replyToken", "==", hashedToken)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).send(
                renderPage("Link Unavailable", `
                    <h2>Reply Link Unavailable</h2>
                    <p>This link has already been used or is invalid.</p>
                `)
            );
        }

        const doc = snapshot.docs[0];
        const data = doc.data();

        if (
            data.status !== "PENDING" ||
            !data.replyTokenExpiry ||
            data.replyTokenExpiry.toDate() < new Date()
        ) {
            return res.status(410).send(
                renderPage("Link Expired", `
                    <h2>Reply Link Expired</h2>
                    <p>This reply link has expired or the question has already been answered.</p>
                `)
            );
        }

        const content = `
            <h2 style="color:#173E70;">Reply to Student Question</h2>

            <div style="background:#F1F5FA;padding:18px;border-radius:8px;line-height:1.8;margin:20px 0;">
                <p><strong>Student:</strong> ${escapeHTML(data.studentName)}</p>
                <p><strong>Email:</strong> ${escapeHTML(data.studentEmail)}</p>
                <p><strong>Question:</strong></p>
                <p style="white-space:pre-wrap;">${escapeHTML(data.question)}</p>
            </div>

            <form method="POST" action="/api/questions/submit-reply">

                <input type="hidden" name="token" value="${escapeHTML(token)}">

                <label style="display:block;font-weight:bold;margin-bottom:10px;">
                    Your Answer
                </label>

                <textarea
                    name="answer"
                    rows="7"
                    maxlength="5000"
                    required
                    style="width:100%;box-sizing:border-box;padding:14px;border:1px solid #CBD5E1;border-radius:8px;font-family:Arial;font-size:15px;resize:vertical;"
                    placeholder="Type your answer here..."
                ></textarea>

                <button
                    type="submit"
                    style="margin-top:20px;background:#173E70;color:white;border:none;padding:14px 28px;border-radius:7px;font-weight:bold;cursor:pointer;"
                >
                    Send Reply
                </button>

            </form>

            <p style="font-size:13px;color:#68778A;margin-top:20px;">
                Submitting this reply will use the link permanently.
            </p>
        `;

        return res.status(200).send(
            renderPage("Reply to Question", content)
        );

    } catch (error) {
        console.error("Reply page error:", error);

        return res.status(500).send(
            renderPage("Error", `
                <h2>Something went wrong</h2>
                <p>Unable to load the reply page. Please try again later.</p>
            `)
        );
    }
};

// Submit teacher's answer
const submitReply = async (req, res) => {
    try {
        const { token, answer } = req.body;

        if (
            typeof token !== "string" ||
            !/^[a-f0-9]{64}$/i.test(token) ||
            typeof answer !== "string" ||
            !answer.trim() ||
            answer.length > 5000
        ) {
            return res.status(400).send(
                renderPage("Invalid Reply", `
                    <h2>Invalid Reply</h2>
                    <p>Please provide a valid answer.</p>
                `)
            );
        }

        const hashedToken = hashToken(token);

        const snapshot = await db
            .collection("questions")
            .where("replyToken", "==", hashedToken)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).send(
                renderPage("Link Unavailable", `
                    <h2>Reply Link Unavailable</h2>
                    <p>This link is invalid or has already been used.</p>
                `)
            );
        }

        const questionRef = snapshot.docs[0].ref;

        // Atomically validate and consume the reply token
        const result = await db.runTransaction(async (transaction) => {
            const questionDoc = await transaction.get(questionRef);

            if (!questionDoc.exists) {
                throw new Error("QUESTION_NOT_FOUND");
            }

            const data = questionDoc.data();

            if (
                data.status !== "PENDING" ||
                data.replyToken !== hashedToken ||
                !data.replyTokenExpiry ||
                data.replyTokenExpiry.toDate() < new Date()
            ) {
                throw new Error("LINK_INVALID_OR_EXPIRED");
            }

            transaction.update(questionRef, {
                answer: answer.trim(),
                status: "ANSWERED",
                answeredAt: FieldValue.serverTimestamp(),

                // Consume token
                replyToken: null,
                replyTokenExpiry: null,

                answerEmailSent: false
            });

            return {
                studentName: data.studentName,
                studentEmail: data.studentEmail
            };
        });

        // Email the answer to the student
        try {
            const answerHTML = `
                <div style="margin:0;padding:30px 15px;background:#F1F5FA;font-family:Arial,sans-serif;color:#17304F;">
                    <div style="max-width:600px;margin:auto;background:white;border-radius:12px;overflow:hidden;">

                        <div style="background:#0A1D37;padding:25px;text-align:center;">
                            <h2 style="color:white;margin:0;">CATALYST</h2>
                            <p style="color:#A8DDB5;letter-spacing:3px;font-size:12px;">
                                CHEMISTRY CENTRE
                            </p>
                        </div>

                        <div style="padding:30px;">
                            <h2 style="color:#173E70;">Your Question Has Been Answered!</h2>

                            <p>Dear ${escapeHTML(result.studentName)},</p>

                            <p>Thank you for contacting Catalyst Chemistry Centre. Here is the response to your question:</p>

                            <div style="background:#F1F5FA;padding:20px;border-radius:8px;margin:20px 0;">
                                <p style="white-space:pre-wrap;">${escapeHTML(answer.trim())}</p>
                            </div>

                            <p>Best regards,<br><strong>Catalyst Chemistry Centre</strong></p>
                        </div>
                    </div>
                </div>
            `;

            await sendEmail(
                result.studentEmail,
                "Answer to Your Question - Catalyst Chemistry Centre",
                answerHTML
            );

            await questionRef.update({
                answerEmailSent: true
            });

            return res.status(200).send(
                renderPage("Reply Sent", `
                    <div style="text-align:center;">
                        <h2 style="color:#16834A;">Reply Sent Successfully!</h2>
                        <p>Your answer has been saved and emailed to the student.</p>
                    </div>
                `)
            );

        } catch (emailError) {
            console.error("Student answer email failed:", emailError);

            return res.status(200).send(
                renderPage("Reply Saved", `
                    <h2 style="color:#B45309;">Answer Saved</h2>
                    <p>Your answer has been saved, but the email could not be sent.</p>
                    <p>Please contact the system administrator to arrange delivery.</p>
                `)
            );
        }

    } catch (error) {
        console.error("Submit reply error:", error);

        const isInvalidLink =
            error.message === "LINK_INVALID_OR_EXPIRED" ||
            error.message === "QUESTION_NOT_FOUND";

        return res.status(isInvalidLink ? 410 : 500).send(
            renderPage(
                "Reply Error",
                isInvalidLink
                    ? `
                        <h2>Reply Link Unavailable</h2>
                        <p>This link has expired or has already been used.</p>
                    `
                    : `
                        <h2>Something Went Wrong</h2>
                        <p>Unable to process your reply. Please try again later.</p>
                    `
            )
        );
    }
};

module.exports = {
    submitQuestion,
    showReplyPage,
    submitReply
};
