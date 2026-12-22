
import "./classes.css";
import Reveal from "./Reveal";

function Classes({ onEnroll }) {
    return (
        <section className="classes-section" id="classes">
            <div className="classes-container">

                <Reveal>
                    <div className="classes-heading">
                        <p>YOUR NEXT CHAPTER BEGINS HERE</p>
                        <h2>Join the Catalyst Journey</h2>
                        <span>
                            Take the first step towards mastering Chemistry.
                        </span>
                    </div>
                </Reveal>

                <Reveal delay={0.15}>
                    <div className="classes-admission-card">

                        <div className="classes-content">

                            <div className="admission-status">
                                <span className="status-dot"></span>
                                ADMISSIONS OPEN
                            </div>

                            <p className="classes-batch">
                                CATALYST CHEMISTRY CENTRE
                            </p>

                            <h3>
                                2029 A/L
                                <span> CHEMISTRY</span>
                            </h3>

                            <h4>
                                Your Chemistry Journey
                                <br />
                                Starts Here!
                            </h4>

                            <div className="classes-coming-soon">
                                <div className="coming-soon-icon">📍</div>

                                <div>
                                    <h5>TechZone Tutorial Centre</h5>

                                    <p className="venue-description">
                                        Your place to learn, explore and master Chemistry.
                                    </p>

                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=TechZone+Tutorial+Centre"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="venue-map-link"
                                    >
                                        <span>View Location on Map</span>
                                        <span className="map-arrow">↗</span>
                                    </a>


                                </div>
                            </div>




                            {/* FIRST CLASS CARD */}

                            <div className="classes-coming-soon">
                                <div className="coming-soon-icon">◷</div>

                                <div>
                                    <span>FIRST CLASS</span>
                                    <h5>Class Commencement</h5>

                                    <p>
                                        <strong>6th January 2027</strong>
                                        <br />
                                        6:00 PM
                                    </p>

                                    <p>We look forward to welcoming our students!</p>
                                </div>
                            </div>


                            <button
                                className="classes-enroll-button"
                                type="button"
                                onClick={onEnroll}
                            >
                                Enrol Now
                                <span>→</span>
                            </button>


                            <p className="classes-note">
                                Admissions are accepted before the
                                commencement of the course.
                            </p>

                        </div>

                        <div className="classes-visual">

                            <div className="visual-circle circle-one"></div>
                            <div className="visual-circle circle-two"></div>

                            <div className="chemistry-flask">
                                <div className="flask-neck"></div>
                                <div className="flask-body">
                                    <div className="flask-liquid"></div>
                                    <div className="flask-bubble bubble-one"></div>
                                    <div className="flask-bubble bubble-two"></div>
                                    <div className="flask-bubble bubble-three"></div>
                                </div>
                            </div>

                            <div className="floating-formula formula-one">
                                H₂O
                            </div>

                            <div className="floating-formula formula-two">
                                C₆H₁₂O₆
                            </div>

                            <div className="floating-formula formula-three">
                                NaCl
                            </div>

                            <div className="visual-caption">
                                <span>LEARN</span>
                                <span>UNDERSTAND</span>
                                <span>ACHIEVE</span>
                            </div>

                        </div>

                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default Classes;
