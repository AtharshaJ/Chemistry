
import { useState } from "react";
import "./contact.css";
import Reveal from "./Reveal";
import AtomLoader from "./AtomLoader";

function Contact() {
    const [formData, setFormData] = useState({
        studentName: "",
        studentEmail: "",
        question: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/questions`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to send your question."
                );
            }

            setMessage(
                "Your question has been sent successfully! We will reply to your email."
            );

            setFormData({
                studentName: "",
                studentEmail: "",
                question: ""
            });

        } catch (err) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                <Reveal>
                    <div className="contact-heading">
                        <p>LET'S CONNECT</p>
                        <h2>Get in Touch</h2>
                        <span>
                            Have questions about our Chemistry classes?
                            We're here to help!
                        </span>
                    </div>
                </Reveal>

                <div className="contact-content">
                    <Reveal direction="left">
                        <div className="teacher-contact-card">
                            <h3>Contact Your Teacher</h3>
                            <p>Feel free to reach out for any enquiries.</p>

                            <div className="contact-detail">
                                <div className="contact-icon">☎</div>
                                <div>
                                    <span>PHONE NUMBER</span>
                                    <a href="tel:+94773651725">
                                        +94 77 365 1725
                                    </a>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <div className="contact-icon">✉</div>
                                <div>
                                    <span>EMAIL ADDRESS</span>
                                    <a href="mailto:pratheebha.chemistry@gmail.com">
                                        pratheebha.chemistry@gmail.com

                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal direction="right" delay={0.15}>
                        <div className="ask-away-card">
                            <h3>Ask Away!</h3>
                            <p>
                                Curious about something? Send us your
                                questions. We'd love to hear from you!
                            </p>

                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    name="studentName"
                                    placeholder="Your name"
                                    value={formData.studentName}
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    type="email"
                                    name="studentEmail"
                                    placeholder="Your email address"
                                    value={formData.studentEmail}
                                    onChange={handleChange}
                                    required
                                />

                                <textarea
                                    name="question"
                                    placeholder="Type your question here..."
                                    rows="5"
                                    value={formData.question}
                                    onChange={handleChange}
                                    required
                                />

                                {message && (
                                    <p className="form-success">{message}</p>
                                )}

                                {error && (
                                    <p className="form-error">{error}</p>
                                )}
                                <button type="submit" disabled={loading}>
                                    {loading ? (
                                        <AtomLoader text="Sending your question..." />
                                    ) : (
                                        <>
                                            Send Message
                                            <span> →</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </Reveal>
                </div>

            </div>
        </section>
    );
}

export default Contact;
