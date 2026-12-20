
import "./home.css";
import Reveal from "./Reveal";

function Home() {
    return (
        <section className="home-hero" id="home">

            <div className="home-content">

                <p className="home-label">
                    CATALYST CHEMISTRY CENTRE
                </p>



                <Reveal>
                    <div className="home-title-card">
                        <h1>WE REMAIN THE CATALYST.</h1>

                        <h1 className="home-highlight">
                            YOU BECOME THE CHANGE.
                        </h1>
                    </div>
                </Reveal>

                <Reveal delay={0.5}>
                    <h2 className="home-subtitle">
                        Every great transformation begins with the right guidance.
                    </h2>

                    <p className="home-description">
                        At Catalyst Chemistry Centre, we believe that every student
                        carries the potential to achieve something extraordinary.
                        Through clear explanations, dedicated guidance, and purposeful
                        practice, we help transform curiosity into understanding,
                        understanding into confidence, and potential into achievement.
                    </p>

                    <div className="home-admission">
                        ADMISSIONS OPEN — 2028 A/L CHEMISTRY
                    </div>

                    <div className="home-buttons">
                        <a href="#teaching" className="home-primary-btn">
                            Explore Our Classes
                        </a>

                        <a href="#contact" className="home-secondary-btn">
                            Enquire Now
                        </a>
                    </div>
                </Reveal>

            </div>

        </section>
    );
}

export default Home;
