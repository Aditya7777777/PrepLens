import { useState,useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

const Home = () => {

    const {loading,generateReport,reports} = useInterview()

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resume, setResume] = useState(null);
    const resumeInputRef = useRef();

    const navigate = useNavigate();

    const handleGenerateReport = async () =>{
        const resumeFile = resumeInputRef.current.files[0];
        const data = await generateReport({jobDescription,selfDescription,resumeFile})
        navigate(`/interview/${data._id}`)
    }

    if(loading){
        return(
            <main className="loading-screen">
                <h1>Loading Your Interview Plan...</h1>
            </main>
        )
    }
    return (
        <main className="home">

            <header className="navbar">
                <div className="navbar__inner">
                    <a className="navbar__brand" href="/" aria-label="Interview Ready home">
                        <span className="navbar__logo" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z" />
                            </svg>
                        </span>
                        <span className="navbar__brand-text">
                            <span className="navbar__name">PrepLens</span>
                            <span className="navbar__divider" aria-hidden="true"></span>
                            <span className="navbar__caption">AI Career Coach</span>
                        </span>
                    </a>

                    <a className="navbar__sample-btn" href="#interview-inputs">
                        <span>Start analyzing</span>
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </header>

            {/* ==================== MAIN CONTENT ==================== */}
            <section className="home__content" aria-labelledby="home-title">
                <div className="home__intro">
                    <div className="home__intro-text">
                        <span className="home__eyebrow">AI-POWERED CAREER PREPARATION</span>
                        <h1 id="home-title">Interview Readiness Analyzer</h1>
                        <p>
                            Analyze your resume against your target job description
                            and discover how to prepare for your next interview.
                        </p>
                    </div>

                    <div className="home__status">
                        <span className="status-dot"></span>
                        AI Report Ready
                    </div>
                </div>

                <section className="home__overview" aria-labelledby="overview-title">
                    <div className="home__overview-heading">
                        <span className="home__eyebrow">YOUR PREPARATION, SIMPLIFIED</span>
                        <h2 id="overview-title">From your experience to interview-ready</h2>
                    </div>
                    <div className="overview-cards">
                        <article className="overview-card">
                            <span className="overview-card__number" aria-hidden="true">01</span>
                            <h3>Bring your background together</h3>
                            <p>
                                Share the job description, upload your resume as a PDF, and describe
                                your skills, experience, and goals. PrepLens uses this context to
                                understand both the role and what you bring to it.
                            </p>
                        </article>
                        <article className="overview-card">
                            <span className="overview-card__number" aria-hidden="true">02</span>
                            <h3>See how you match</h3>
                            <p>
                                Get an AI-powered comparison of your experience and the role’s
                                requirements, including a match score to help you see where your
                                strengths align and what to focus on.
                            </p>
                        </article>
                        <article className="overview-card">
                            <span className="overview-card__number" aria-hidden="true">03</span>
                            <h3>Prepare with a tailored report</h3>
                            <p>
                                Generate a personalized interview plan based on your profile and
                                target role. Your recent plans stay available here so you can revisit
                                each report and its match score.
                            </p>
                        </article>
                    </div>
                </section>

                <div className="interview-input-group" id="interview-inputs">
                    {/* LEFT PANEL */}
                    <section className="input-panel input-panel--job">
                        <div className="field-heading">
                            <div className="field-heading__title">
                                <span className="field-icon">01</span>
                                <label htmlFor="jobDescription">Job Description</label>
                            </div>
                            <span className="character-count">
                                {jobDescription.length} chars
                            </span>
                        </div>

                        <p className="field-description">
                            Paste the job requirements and responsibilities.
                        </p>

                        <textarea
                            className="text-field text-field--job"
                            id="jobDescription"
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Enter the job description here..."
                        />
                    </section>

                    {/* RIGHT PANEL */}
                    <section className="input-panel input-panel--details">
                        <div className="resume-section">
                            <div className="field-heading">
                                <div className="field-heading__title">
                                    <span className="field-icon">02</span>
                                    <label htmlFor="resume">Upload Resume</label>
                                </div>
                                <span className="file-type">PDF ONLY</span>
                            </div>

                            <p className="field-description">
                                Upload your latest resume for analysis.
                            </p>

                            <div className={`resume-upload ${resume ? "has-file" : ""}`}>
                                <input
                                    ref={resumeInputRef}
                                    className="resume-upload__input"
                                    type="file"
                                    id="resume"
                                    accept=".pdf,application/pdf"
                                    onChange={(e) => setResume(e.target.files?.[0] || null)}
                                />
                                <label className="resume-upload__label" htmlFor="resume">
                                    <span className="resume-upload__icon">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="M12 16V8M12 8l-3 3M12 8l3 3" />
                                            <path d="M4 16.5V18a2 2 0 002 2h12a2 2 0 002-2v-1.5" />
                                        </svg>
                                    </span>
                                    <span className="resume-upload__button">
                                        {resume ? "Change PDF" : "Upload PDF"}
                                    </span>
                                    <span className="resume-upload__hint">
                                        {resume ? resume.name : "Drag & drop or browse · Max 10 MB"}
                                    </span>
                                </label>
                            </div>
                        </div>

                        <div className="self-description">
                            <div className="field-heading">
                                <div className="field-heading__title">
                                    <span className="field-icon">03</span>
                                    <label htmlFor="selfDescription">Self Description</label>
                                </div>
                                <span className="character-count">
                                    {selfDescription.length} chars
                                </span>
                            </div>

                            <p className="field-description">
                                Tell us about your skills, experience and goals.
                            </p>

                            <textarea
                                className="text-field text-field--self"
                                id="selfDescription"
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                placeholder="Describe yourself in a few sentences..."
                            />
                        </div>

                        <button onClick={handleGenerateReport} className="generate-btn" type="button">
                            Generate Interview Report
                            <span className="arrow">→</span>
                        </button>
                    </section>
                </div>
            </section>
        </main>
    );
};

export default Home;