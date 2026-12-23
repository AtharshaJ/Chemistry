
import "./Footer.css";
import CatalystLogo from "./CatalystLogo";
import { useState } from "react";

function Footer({ onEnroll }) {

    const [bottleOpened, setBottleOpened] = useState(false);

    const handleBackToTop = () => {
        if (bottleOpened) return;

        setBottleOpened(true);

        scrollToSection("home");

        setTimeout(() => {
            setBottleOpened(false);
        }, 1200);
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth"
        });
    };

    return (
        <footer className="site-footer">

            <div className="footer-container">
                <div className="footer-brand">
                    <div className="footer-logo-oval">
                        <CatalystLogo />
                    </div>

                    <p>
                        Building strong foundations in Chemistry
                        through dedicated teaching and purposeful learning.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <button onClick={() => scrollToSection("home")}>Home</button>
                    <button onClick={() => scrollToSection("about")}>About</button>
                    <button onClick={() => scrollToSection("teaching")}>Teaching Approach</button>
                    <button onClick={() => scrollToSection("classes")}>Classes</button>
                    <button onClick={() => scrollToSection("contact")}>Contact</button>
                </div>

                <div className="footer-enrollment">
                    <h3>Start Your Chemistry Journey</h3>

                    <p>
                        Take the first step towards achieving
                        your academic goals.
                    </p>

                    <button
                        className="footer-enroll-button"
                        type="button"
                        onClick={onEnroll}
                    >
                        Enrol Now
                        <span>→</span>
                    </button>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Catalyst Chemistry Centre.
                    All Rights Reserved.
                </p>
            </div>

            <button
                className={`back-to-top ${bottleOpened ? "bottle-opened" : ""}`}
                onClick={handleBackToTop}
                aria-label="Back to top"
                title="Back to top"
            >
                <span className="bottle-lid"></span>

                <svg viewBox="0 0 48 58" className="bottle-icon">
                    <path
                        d="M17 5 H31 V16 L36 22 V49 Q36 54 31 54 H17 Q12 54 12 49 V22 L17 16 Z"
                        fill="#A8DDB5"
                        stroke="#123D2A"
                        strokeWidth="2"
                    />
                    <path
                        d="M13 34 Q24 29 35 34 V49 Q35 53 30 53 H18 Q13 53 13 49 Z"
                        fill="#16A34A"
                    />
                    <path
                        d="M17 5 H31 V16 H17 Z"
                        fill="#F5FFF6"
                        stroke="#123D2A"
                        strokeWidth="2"
                    />
                    <circle cx="21" cy="42" r="2" fill="#F5FFF6" />
                    <circle cx="28" cy="38" r="2.5" fill="#F5FFF6" />
                </svg>

                <span className="bubble bubble-one"></span>
                <span className="bubble bubble-two"></span>
                <span className="bubble bubble-three"></span>
            </button>

        </footer>
    );
}

export default Footer;
