
import { useState } from "react";
import "./Enrollment.css";

function Enrollment() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className="enrollment-section">
            <div className="enrollment-container">

                {!submitted ? (
                    <>
                        <div className="enrollment-heading">
                            <p>TAKE THE FIRST STEP</p>
                            <h1>Join Catalyst Chemistry Centre</h1>
                            <span>2028 A/L Chemistry Batch</span>
                            <p className="enrollment-description">
                                Begin your Chemistry journey with dedicated
                                guidance and purposeful learning.
                            </p>
                        </div>

                        <div className="enrollment-card">
                            <form onSubmit={handleSubmit}>
                                <h2>Student Information</h2>
                                <p className="enrollment-form-description">
                                    Please fill in the details below.
                                </p>

                                <div className="enrollment-field">
                                    <label>Student's Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter student's full name"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>School Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter school name"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>Student's Contact Number</label>
                                    <input
                                        type="tel"
                                        placeholder="e.g. 0771234567"
                                        pattern="[0-9+ ]{9,15}"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>Parent / Guardian Contact Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Enter parent / guardian number"
                                        pattern="[0-9+ ]{9,15}"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="enrollment-submit"
                                >
                                    Submit Enrolment
                                    <span>→</span>
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="enrollment-success">
                        <div className="success-icon">✓</div>
                        <p className="success-label">FORM SUBMITTED</p>
                        <h1>Thank You!</h1>
                        <h3>Your enrolment details have been received.</h3>

                        <p>
                            Once your enrolment is confirmed, you will receive
                            a confirmation message via WhatsApp.
                        </p>

                        <p className="success-footer">
                            We look forward to welcoming you to
                            Catalyst Chemistry Centre!
                        </p>

                        <button
                            onClick={() => setSubmitted(false)}
                            className="enrollment-back-button"
                        >
                            Back to Form
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}

export default Enrollment;
