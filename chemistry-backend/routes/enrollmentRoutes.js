const express = require("express");

const router = express.Router();

const {
    submitEnrollment
} = require("../controllers/enrollmentController");

const {
    showDecisionPage,
    confirmDecision
} = require("../controllers/decisionController");

// Student submits enrollment
router.post("/", submitEnrollment);

// Teacher opens decision confirmation page
router.get("/decision/:token", showDecisionPage);

// Teacher confirms the decision
router.post("/confirm-decision", confirmDecision);

module.exports = router;