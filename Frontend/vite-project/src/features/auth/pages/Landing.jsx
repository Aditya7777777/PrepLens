import { Link } from "react-router";
import "./landing.scss";

const Landing = () => (
    <main className="landing-page">
        <header className="landing-nav">
            <Link className="landing-brand" to="/" aria-label="PrepLens home">
                <span className="landing-brand__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z" />
                    </svg>
                </span>
                <span>PrepLens</span>
                <span className="landing-brand__caption">AI Career Coach</span>
            </Link>
            <div className="landing-nav__actions">
                <Link className="landing-nav__login" to="/login">Sign in</Link>
                <Link className="landing-button landing-button--small" to="/register">
                    Get started <span aria-hidden="true">→</span>
                </Link>
            </div>
        </header>

        <section className="landing-hero" aria-labelledby="landing-title">
            <div className="landing-hero__copy">
                <span className="landing-eyebrow">
                    <span className="landing-eyebrow__dot" />
                    YOUR NEXT INTERVIEW, IN FOCUS
                </span>
                <h1 id="landing-title">
                    Walk into your next interview <span>ready.</span>
                </h1>
                <p>
                    PrepLens connects your experience to the role you want, then turns
                    that insight into a focused plan for interview day.
                </p>
                <div className="landing-hero__actions">
                    <Link className="landing-button" to="/login">
                        Build my interview plan <span aria-hidden="true">→</span>
                    </Link>
                    <a className="landing-text-link" href="#how-it-works">
                        See how it works <span aria-hidden="true">↓</span>
                    </a>
                </div>
                <div className="landing-proof">
                    <span className="landing-proof__spark" aria-hidden="true">✦</span>
                    <span>Personalized preparation, built around your experience</span>
                </div>
            </div>

            <div className="report-preview" aria-label="Preview of a personalized interview report">
                <div className="report-preview__top">
                    <div>
                        <span className="report-preview__label">YOUR ROLE MATCH</span>
                        <h2>Product Designer</h2>
                    </div>
                    <span className="report-preview__badge">
                        <span /> Report preview
                    </span>
                </div>
                <div className="match-card">
                    <div className="match-card__score">
                        <span className="match-card__value">86</span>
                        <span className="match-card__unit">/ 100</span>
                    </div>
                    <div className="match-card__summary">
                        <strong>Strong alignment</strong>
                        <span>Your experience has a lot to offer.</span>
                    </div>
                    <div className="match-card__meter"><span /></div>
                </div>
                <div className="report-preview__section">
                    <div className="report-preview__section-title">
                        <span className="preview-icon preview-icon--pink">✳</span>
                        <span>Strengths to lead with</span>
                        <span className="preview-count">03</span>
                    </div>
                    <div className="preview-tags">
                        <span>Product thinking</span>
                        <span>Prototyping</span>
                        <span>Collaboration</span>
                    </div>
                </div>
                <div className="report-preview__section report-preview__section--last">
                    <div className="report-preview__section-title">
                        <span className="preview-icon preview-icon--violet">✧</span>
                        <span>Practice for your interview</span>
                        <span className="preview-count">→</span>
                    </div>
                    <p>How would you validate a design decision with limited user data?</p>
                </div>
                <div className="report-preview__glow" aria-hidden="true" />
            </div>
        </section>

        <section className="landing-process" id="how-it-works" aria-labelledby="process-title">
            <div className="landing-section-heading">
                <span className="landing-eyebrow">A CLEARER WAY TO PREPARE</span>
                <h2 id="process-title">Make every part of your story count.</h2>
                <p>Go from “I hope I’m ready” to knowing what to focus on.</p>
            </div>
            <div className="landing-feature-grid">
                <article className="landing-feature">
                    <span className="landing-feature__number">01</span>
                    <h3>Bring your context</h3>
                    <p>Share your resume, the job description, and what you want an interviewer to know about you.</p>
                </article>
                <article className="landing-feature">
                    <span className="landing-feature__number">02</span>
                    <h3>See where you stand</h3>
                    <p>Understand how your experience lines up with the role, including strengths and areas to sharpen.</p>
                </article>
                <article className="landing-feature">
                    <span className="landing-feature__number">03</span>
                    <h3>Practice with purpose</h3>
                    <p>Get role-specific interview questions and a preparation plan shaped around your profile.</p>
                </article>
            </div>
        </section>

        <section className="landing-cta" aria-labelledby="cta-title">
            <div>
                <span className="landing-eyebrow">YOUR NEXT STEP STARTS HERE</span>
                <h2 id="cta-title">Turn preparation into confidence.</h2>
            </div>
            <Link className="landing-button" to="/login">
                Get started <span aria-hidden="true">→</span>
            </Link>
        </section>

        <footer className="landing-footer">
            <span>PrepLens <span aria-hidden="true">·</span> AI Career Coach</span>
            <span>Prepare with clarity. Show up as yourself.</span>
        </footer>
    </main>
);

export default Landing;
