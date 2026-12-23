
import { useState } from "react";
import "./Enrollment.css";
import AtomLoader from "./AtomLoader";

function Enrollment({ onBack }) {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        studentName: "",
        schoolName: "",
        phone: "",
        email: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/enrollments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...formData,
                        className: "2029 A/L Chemistry Batch"
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Enrollment submission failed."
                );
            }

            setSubmitted(true);

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        } catch (error) {
            console.error("Enrollment error:", error);

            setError(
                error.message === "Failed to fetch"
                    ? "Cannot connect to the server. Please try again later."
                    : error.message
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="enrollment-section">
            <div className="enrollment-container">
                <button
                    type="button"
                    className="enrollment-website-back"
                    onClick={onBack}
                >
                    ← Back to Website
                </button>

                {!submitted ? (
                    <>
                        <div className="enrollment-heading">
                            <p>TAKE THE FIRST STEP</p>
                            <h1>Join Catalyst Chemistry Centre</h1>
                            <span>2029 A/L Chemistry Batch</span>

                            <p className="enrollment-description">
                                Fill in the form below to register your interest,
                                or contact us directly to reserve your seat.
                            </p>
                        </div>

                        <div className="enrollment-card">
                            <form onSubmit={handleSubmit}>
                                <h2>Student Information</h2>

                                <p className="enrollment-form-description">
                                    Begin your Chemistry journey with dedicated
                                    guidance and purposeful learning.
                                </p>

                                <div className="enrollment-field">
                                    <label>Student's Full Name</label>
                                    <input
                                        type="text"
                                        name="studentName"
                                        value={formData.studentName}
                                        onChange={handleChange}
                                        placeholder="Enter student's full name"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>School Name</label>
                                    <input
                                        type="text"
                                        name="schoolName"
                                        value={formData.schoolName}
                                        onChange={handleChange}
                                        placeholder="Enter school name"
                                        required
                                    />
                                </div>



                                <div className="enrollment-field">
                                    <label>Contact Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="e.g. 0771234567"
                                        pattern="[0-9+ ]{9,15}"
                                        required
                                    />
                                </div>

                                <div className="enrollment-field">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter email address"
                                        required
                                    />
                                </div>

                                {error && (
                                    <p className="enrollment-error">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="enrollment-submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <AtomLoader text="Submitting your enrolment..." />
                                    ) : (
                                        <>
                                            Submit Enrolment
                                            <span>→</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="enrollment-success">
                        <div className="success-icon">✓</div>

                        <p className="success-label">
                            APPLICATION RECEIVED
                        </p>

                        <h1>Thank You!</h1>

                        <h3>Your enrolment application has been submitted.</h3>

                        <p>
                            Your application is now awaiting approval.
                            You will receive an email once your enrolment
                            decision has been made.
                        </p>

                        <p className="success-footer">
                            We look forward to welcoming you to
                            Catalyst Chemistry Centre!
                        </p>

                        <button
                            onClick={() => {
                                setSubmitted(false);
                                setFormData({
                                    studentName: "",
                                    schoolName: "",
                                    phone: "",
                                    email: ""
                                });
                            }}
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
