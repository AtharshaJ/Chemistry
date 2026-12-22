
const express = require("express");

const router = express.Router();

const {
    submitQuestion,
    showReplyPage,
    submitReply
} = require("../controllers/questionController");

// Student submits a question
router.post("/", submitQuestion);

// TR opens the reply page
router.get("/reply/:token", showReplyPage);

// TR submits the answer
router.post("/submit-reply", submitReply);

module.exports = router;
