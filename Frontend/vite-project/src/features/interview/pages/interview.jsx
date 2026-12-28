import { useState,useEffect } from "react";
import { useLocation } from "react-router";
import "../../interview/style/interview.scss";
import { useInterview } from "../hooks/useInterview";
import { useParams } from "react-router";


const sections = [
    { id: "technical", label: "Technical questions", number: "01" },
    { id: "behavioral", label: "Behavioral questions", number: "02" },
    { id: "roadmap", label: "Road Map", number: "03" },
];

const Interview = ({ data }) => {
    const {report,getReportById,loading} = useInterview();
    const {interviewId} = useParams();
    const location = useLocation();
    const [activeSection, setActiveSection] = useState("technical");

    useEffect(()=>{
      if(interviewId){
        getReportById(interviewId)
      }else{
        getReports()
      }
    },[interviewId])

    if(loading){
        return(
            <main className="loading-screen">
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    if (!report) {
    return (
        <main className="loading-screen">
            <h1>Interview report not found.</h1>
        </main>
    );
}
    const score = Number(report.matchScore);
    const hasScore =
        report.matchScore !== null &&
        report.matchScore !== undefined &&
        Number.isFinite(score);
    const scoreAngle = hasScore ? `${Math.min(100, Math.max(0, score))}%` : "0%";
    const questions =
        activeSection === "technical"
            ? report.technicalQuestions
            : report.behavioralQuestions;
    const plans = report.preparationPlans;
    const skillGaps = Array.isArray(report.skillGaps) ? report.skillGaps : [];
    const skillPriorities = [
        { severity: "high", label: "High priority" },
        { severity: "medium", label: "Medium priority" },
        { severity: "low", label: "Low priority" },
        { severity: "unspecified", label: "Priority not set" }
    ]
        .map((priority) => ({
            ...priority,
            gaps: skillGaps.filter((gap) => {
                const severity = String(gap.severity).toLowerCase();
                return priority.severity === "unspecified"
                    ? !["high", "medium", "low"].includes(severity)
                    : severity === priority.severity;
            })
        }))
        .filter((priority) =>
            priority.severity === "unspecified"
                ? priority.gaps.length > 0
                : true
        );

    return (
        <main className="interview-results">
            <aside className="interview-results__navigation" aria-label="Report navigation">
                <p className="interview-results__nav-label">YOUR REPORT</p>
                <nav className="interview-results__nav">
                    {sections.map((section) => (
                        <button
                            className={`interview-results__nav-item ${
                                activeSection === section.id ? "is-active" : ""
                            }`}
                            key={section.id}
                            type="button"
                            aria-pressed={activeSection === section.id}
                            onClick={() => setActiveSection(section.id)}
                        >
                            <span className="interview-results__nav-number">{section.number}</span>
                            <span>{section.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            <section className="interview-results__main" aria-live="polite">
                <header className="interview-results__header">
                    <div>
                        <span className="interview-results__eyebrow">YOUR PERSONALIZED REPORT</span>
                        <h1>
                            {activeSection === "roadmap"
                                ? "Your preparation road map"
                                : activeSection === "behavioral"
                                  ? "Behavioral questions"
                                  : "Technical questions"}
                        </h1>
                        <p>
                            {activeSection === "roadmap"
                                ? "A focused plan to help you prepare for your next interview."
                                : "Review each question, what it evaluates, and a suggested answer."}
                        </p>
                    </div>
                    <div
                        className="interview-results__score"
                        aria-label={`Match score: ${hasScore ? `${score}%` : "not available"}`}
                    >
                        <div
                            className="interview-results__score-ring"
                            style={{ "--score-angle": scoreAngle }}
                        >
                            <span>{hasScore ? `${score}%` : "—"}</span>
                        </div>
                        <span className="interview-results__score-label">Match score</span>
                    </div>
                </header>

                {activeSection === "roadmap" ? (
                    Array.isArray(plans) && plans.length > 0 ? (
                        <div className="interview-results__plans">
                            {plans.map((plan, index) => (
                                <article className="interview-results__plan" key={plan._id ?? plan.day ?? index}>
                                    <span className="interview-results__plan-day">
                                        DAY {plan.day ?? index + 1}
                                    </span>
                                    <div className="interview-results__plan-content">
                                        <h2>{plan.focus}</h2>
                                        {Array.isArray(plan.tasks) && plan.tasks.length > 0 ? (
                                            <ul>
                                                {plan.tasks.map((task, taskIndex) => (
                                                    <li key={`${taskIndex}-${task}`}>{task}</li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="interview-results__empty">No tasks provided for this day.</p>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="interview-results__empty">No preparation plan is available yet.</p>
                    )
                ) : Array.isArray(questions) && questions.length > 0 ? (
                    <div className="interview-results__questions">
                        {questions.map((item, index) => (
                            <article className="interview-results__question" key={`${index}-${item.question}`}>
                                <div className="interview-results__question-heading">
                                    <span className="interview-results__question-number">
                                        QUESTION {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h2>{item.question}</h2>
                                </div>
                                {item.intention && (
                                    <div className="interview-results__intention">
                                        <span>WHAT THIS TESTS</span>
                                        <p>{item.intention}</p>
                                    </div>
                                )}
                                {item.answer && (
                                    <details className="interview-results__answer">
                                        <summary>Suggested answer</summary>
                                        <p>{item.answer}</p>
                                    </details>
                                )}
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="interview-results__empty">
                        No {activeSection} questions are available in this report.
                    </p>
                )}
            </section>

            <aside className="interview-results__skills" aria-labelledby="skill-gaps-title">
                <div className="interview-results__skills-heading">
                    <span className="interview-results__eyebrow">AREAS TO IMPROVE</span>
                    <h2 id="skill-gaps-title">Skill gaps</h2>
                    <p>Focus on these skills to strengthen your interview readiness.</p>
                </div>
                {skillGaps.length > 0 ? (
                    <div className="interview-results__skill-groups">
                        {skillPriorities.map(({ severity, label, gaps }) => (
                            <section
                                className={`interview-results__skill-group is-${severity}`}
                                key={severity}
                                aria-labelledby={`skill-${severity}-title`}
                            >
                                <h3 id={`skill-${severity}-title`}>
                                    {label}
                                    <span>{gaps.length}</span>
                                </h3>
                                {gaps.length > 0 ? (
                                    <ul className="interview-results__skill-list">
                                        {gaps.map((gap, index) => (
                                            <li
                                                className="interview-results__skill"
                                                key={`${index}-${gap.skill}`}
                                            >
                                                <span>{gap.skill}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="interview-results__skill-empty">
                                        No {label.toLowerCase()} skill gaps.
                                    </p>
                                )}
                            </section>
                        ))}
                    </div>
                ) : (
                    <p className="interview-results__empty">No skill gaps were provided.</p>
                )}
            </aside>
        </main>
    );
};

export default Interview;
