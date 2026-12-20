
import "./Contact.css";
import Reveal from "./Reveal";

function Contact() {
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
                                    <a href="tel:+94771234567">
                                        +94 77 123 4567
                                    </a>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <div className="contact-icon">✉</div>
                                <div>
                                    <span>EMAIL ADDRESS</span>
                                    <a href="mailto:teacher@example.com">
                                        teacher@example.com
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

                            <form onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    required
                                />

                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    required
                                />

                                <textarea
                                    placeholder="Type your question here..."
                                    rows="5"
                                    required
                                />

                                <button type="submit">
                                    Send Message <span>→</span>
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
