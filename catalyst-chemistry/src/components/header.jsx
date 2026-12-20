
import { useState } from "react";
import "./header.css";
import CatalystLogo from "./CatalystLogo";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <div className="header-container">

                <a href="#home" className="header-logo" onClick={closeMenu}>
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
                    <a href="#home" onClick={closeMenu}>Home</a>
                    <a href="#about" onClick={closeMenu}>About</a>
                    <a href="#teaching" onClick={closeMenu}>Teaching Approach</a>
                    <a href="#classes" onClick={closeMenu}>Classes</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>

                    <a
                        href="#contact"
                        className="enroll-button"
                        onClick={closeMenu}
                    >
                        Enroll Now
                    </a>
                </nav>

            </div>
        </header>
    );
}

export default Header;
