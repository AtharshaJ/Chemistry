
import "./TeachingApproach.css";
import Reveal from "./Reveal";

const teachingPoints = [
    {
        number: "01",
        subtitle: "BUILD STRONG FOUNDATIONS",
        title: "Learning from the Basics",
        description:
            "Every topic begins with its fundamentals. We build understanding step by step before moving towards advanced concepts.",
    },
    {
        number: "02",
        subtitle: "THINK BEYOND MEMORISING",
        title: "Understanding Concepts",
        description:
            "We focus on the logic behind chemical concepts, helping students understand why reactions happen instead of simply memorising them.",
    },
    {
        number: "03",
        subtitle: "MEASURE YOUR PROGRESS",
        title: "Frequent Examinations",
        description:
            "Regular examinations help identify weaknesses, develop time management and build confidence.",
    },
    {
        number: "04",
        subtitle: "PRACTISE WHAT YOU LEARN",
        title: "Topic-Based Practice",
        description:
            "After each topic, students practise carefully selected questions to reinforce their understanding.",
    },
    {
        number: "05",
        subtitle: "PREPARE FOR THE REAL EXAM",
        title: "Past & Model Papers",
        description:
            "Detailed paper discussions develop answering techniques and help students tackle challenging questions.",
    },
    {
        number: "06",
        subtitle: "START TOGETHER, GROW TOGETHER",
        title: "Structured Enrolment",
        description:
            "Admissions are accepted before the course begins, ensuring everyone starts from the first lesson.",
    },
];

function AtomModel() {
    return (
        <div className="teaching-atom">
            <div className="teaching-orbit orbit-one">
                <span className="teaching-electron"></span>
            </div>

            <div className="teaching-orbit orbit-two">
                <span className="teaching-electron"></span>
            </div>

            <div className="teaching-orbit orbit-three">
                <span className="teaching-electron"></span>
            </div>

            <div className="teaching-nucleus"></div>
        </div>
    );
}

function TeachingApproach() {
    return (
        <section className="teaching-section" id="teaching">
            <div className="teaching-container">

                <Reveal>
                    <div className="teaching-heading">
                        <p>THE CATALYST DIFFERENCE</p>
                        <h2>Our Teaching Approach</h2>
                        <span>
                            A structured journey from understanding the basics
                            to mastering examination questions.
                        </span>
                    </div>
                </Reveal>

                <div className="teaching-grid">
                    {teachingPoints.map((point, index) => (
                        <Reveal
                            key={point.number}
                            delay={(index % 3) * 0.12}
                        >
                            <article className="teaching-card">

                                <div className="teaching-card-top">
                                    <span className="teaching-number">
                                        {point.number}
                                    </span>

                                    <AtomModel />
                                </div>

                                <p className="teaching-subtitle">
                                    {point.subtitle}
                                </p>

                                <h3>{point.title}</h3>

                                <p className="teaching-description">
                                    {point.description}
                                </p>

                                <div className="teaching-card-decoration"></div>

                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.2}>
                    <p className="teaching-closing">
                        Understand the concepts. Practise with purpose.
                        Perform with confidence.
                    </p>
                </Reveal>

            </div>
        </section>
    );
}

export default TeachingApproach;
