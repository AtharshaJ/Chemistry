
import "./about.css";
import Reveal from "./Reveal";

const teacher = {
    name: "Mr. Aravind Kumar",
    role: "Chemistry Educator",
    introduction:
        "With a passion for Chemistry and student development, I believe in making complex concepts easier to understand through clear explanations, structured learning and dedicated guidance.",
    qualifications: [
        "B.Sc. in Chemistry",
        "M.Sc. in Chemistry",
        "Advanced Certificate in Education",
    ],
    currentWorkplace: "Catalyst Chemistry Centre",
    previousWorkplaces: [
        {
            name: "Greenfield College",
            position: "Chemistry Teacher",
            period: "2021 – 2024",
        },
        {
            name: "Royal Science Institute",
            position: "Visiting Chemistry Lecturer",
            period: "2018 – 2021",
        },
    ],
};

function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                <Reveal>
                    <div className="about-heading">
                        <p>THE PERSON BEHIND CATALYST</p>
                        <h2>Meet Your Teacher</h2>
                        <span>
                            Dedicated guidance. Strong foundations.
                            A journey towards success.
                        </span>
                    </div>
                </Reveal>

                <div className="teacher-profile">

                    <Reveal direction="left">
                        <div className="teacher-photo-wrapper">
                            <img
                                src="/teacher.png"
                                alt="Chemistry teacher"
                                className="teacher-photo"
                            />
                            <div className="teacher-photo-caption">
                                <span>YOUR CHEMISTRY EDUCATOR</span>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal direction="right">
                        <div className="teacher-introduction">
                            <p className="teacher-label">
                                YOUR GUIDE THROUGH CHEMISTRY
                            </p>

                            <h3>{teacher.name}</h3>
                            <h4>{teacher.role}</h4>

                            <p className="teacher-description">
                                {teacher.introduction}
                            </p>

                            <div className="teacher-tag">
                                2028 A/L CHEMISTRY
                            </div>
                        </div>
                    </Reveal>

                </div>

                <div className="teacher-info-grid">

                    <Reveal delay={0.1}>
                        <div className="teacher-info-card">
                            <div className="info-card-icon">✦</div>
                            <h3>Qualifications</h3>

                            <ul>
                                {teacher.qualifications.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>

                    <Reveal delay={0.2}>
                        <div className="teacher-info-card">
                            <div className="info-card-icon">⌂</div>
                            <h3>Current Workplace</h3>

                            <p>{teacher.currentWorkplace}</p>
                            <span>Currently teaching Chemistry</span>
                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <div className="teacher-info-card previous-work-card">
                            <div className="info-card-icon">↗</div>
                            <h3>Previous Workplaces</h3>

                            <div className="workplace-list">
                                {teacher.previousWorkplaces.map((work, index) => (
                                    <div className="workplace-item" key={index}>
                                        <div className="workplace-dot"></div>
                                        <div>
                                            <h4>{work.name}</h4>
                                            <p>{work.position}</p>
                                            <span>{work.period}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                </div>

            </div>
        </section>
    );
}

export default About;
