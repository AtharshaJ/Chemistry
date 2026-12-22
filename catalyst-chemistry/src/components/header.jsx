
import { useState } from "react";
import "./header.css";
import CatalystLogo from "./CatalystLogo";

function Header({ onEnroll }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <div className="header-container">

                <a
                    href="#home"
                    className="header-logo"
                    onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("home")?.scrollIntoView({
                            behavior: "smooth"
                        });
                    }}
                >
                    <CatalystLogo />
                </a>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span className={menuOpen ? "bar open" : "bar"}></span>
                    <span className={menuOpen ? "bar open" : "bar"}></span>
                    <span className={menuOpen ? "bar open" : "bar"}></span>
                </button>

                <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

                    <a href="#home" onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
                    }}>Home</a>

                    <a href="#about" onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                    }}>About</a>

                    <a href="#teaching" onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("teaching")?.scrollIntoView({ behavior: "smooth" });
                    }}>Teaching Approach</a>

                    <a href="#classes" onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("classes")?.scrollIntoView({ behavior: "smooth" });
                    }}>Classes</a>

                    <a href="#contact" onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}>Contact</a>

                    <button
                        type="button"
                        className="enroll-button"
                        onClick={() => {
                            closeMenu();
                            onEnroll();
                        }}
                    >
                        Enroll Now
                    </button>

                </nav>

            </div>
        </header>
    );
}

export default Header;
