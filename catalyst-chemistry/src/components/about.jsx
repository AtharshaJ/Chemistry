
import "./about.css";
import Reveal from "./Reveal";

const teacher = {
    name: "Mrs. Pratheebha Jeyakanthan",
    role: "Teacher",
    introduction:
        "With a passion for Chemistry and student development, I believe in making complex concepts easier to understand through clear explanations, structured learning and dedicated guidance.",
    qualifications: [
        "B.Sc. , PGDE",

    ],
    currentWorkplace: "J/Methodist Girls' High School",
    previousWorkplaces: [

        {
            name: "P/Fathima Balika Maha Vidyalaya and P/President's Science College",
            position: "Chemistry Teacher",
            period: "2005 – 2011",
        },
        {
            name: "J/Vadamaradchy Central Ladies College",
            position: "Chemistry Teacher",
            period: "2011 – 2016",
        },
        {
            name: "J/Hartley College",
            position: "Chemistry Teacher",
            period: "2016 – 2025",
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
                                src="/teacher.jpeg"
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
                                2029 A/L CHEMISTRY
                            </div>
                        </div>
                    </Reveal>

                </div>

                <div className="teacher-info-grid">

                    <Reveal delay={0.1}>
                        <div className="teacher-info-card combined-info-card">

                            <div className="combined-info-section">
                                <h3>Qualifications</h3>

                                <ul className="chemistry-info-list">
                                    {teacher.qualifications.map((item, index) => (
                                        <li key={index}>
                                            <span className={`test-tube tube-${index % 3}`}>
                                                <span className="test-tube-liquid"></span>
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="combined-info-section">
                                <h3>Teaching Experience</h3>

                                <ul className="chemistry-info-list">
                                    <li>
                                        <span className="test-tube tube-1">
                                            <span className="test-tube-liquid"></span>
                                        </span>
                                        <span>{teacher.currentWorkplace}</span>
                                    </li>
                                </ul>

                                <p className="workplace-description">
                                    Currently teaching Chemistry
                                </p>
                            </div>

                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <div className="teacher-info-card previous-work-card">

                            <h3>Teaching Journey</h3>
                            <p className="timeline-subtitle">
                                Previous Workplaces
                            </p>

                            <div className="career-timeline">
                                {teacher.previousWorkplaces.map((work, index) => (
                                    <div className="timeline-item" key={index}>

                                        <div className="timeline-marker">
                                            <span className="timeline-liquid"></span>
                                        </div>

                                        <div className="timeline-content">
                                            <span className="timeline-period">
                                                {work.period}
                                            </span>

                                            <h4>{work.name}</h4>

                                            <p>{work.position}</p>
                                        </div>

                                    </div>
                                ))}
                            </div>

                        </div>
                    </Reveal>

                    <Reveal delay={0.4}>
                        <div className="teacher-info-card">
                            <div className="info-card-icon">✎</div>

                            <h3>Paper Marking Experience</h3>

                            <div className="experience-highlight">
                                <h2>10+</h2>
                                <p>Years of Experience</p>
                            </div>

                            <span>
                                Experienced in Chemistry examination paper marking.
                            </span>
                        </div>
                    </Reveal>

                </div>

            </div>
        </section>
    );
}

export default About;
