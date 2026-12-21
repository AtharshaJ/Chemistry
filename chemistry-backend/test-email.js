require("dotenv").config();

const sendEmail = require("./services/emailService");

const testEmail = async () => {
    try {
        await sendEmail(
            process.env.TR_EMAIL,
            "Chemistry Class - Test Email",
            "<h2>Email configuration successful!</h2><p>Your Chemistry enrollment system can now send emails.</p>"
        );

        console.log("Test email sent!");

    } catch (error) {
        console.error("Test failed:", error.message);
    }
};

testEmail();