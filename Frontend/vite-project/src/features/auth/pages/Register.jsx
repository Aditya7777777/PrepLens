import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { loading, handleRegister } = useAuth();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await handleRegister({ username, email, password });
            navigate("/app");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to register.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <main className="loading-screen" role="status"><h1>Checking your account...</h1></main>;
    }

    return (
        <main className="auth-page">
            <header className="auth-nav">
                <Link className="auth-nav__brand" to="/" aria-label="PrepLens home">
                    <span className="auth-nav__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z" /></svg>
                    </span>
                    PrepLens
                    <span className="auth-nav__caption">AI Career Coach</span>
                </Link>
                <p className="auth-nav__hint">Already have an account? <Link to="/login">Sign in</Link></p>
            </header>

            <section className="auth-layout">
                <div className="auth-story">
                    <span className="auth-story__eyebrow">START WITH WHAT MAKES YOU, YOU</span>
                    <h1>Your experience deserves to be seen.</h1>
                    <p>Create your PrepLens account and turn your resume and target role into a preparation plan that feels personal.</p>
                    <ul className="auth-story__points">
                        <li>Discover strengths that match the role</li>
                        <li>Know what to practice before interview day</li>
                        <li>Keep every preparation report in one place</li>
                    </ul>
                </div>

                <div className="form-container">
                    <h2>Create your account</h2>
                    <p>A few details to get your preparation started.</p>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        {error && <p className="auth-form-error" role="alert">{error}</p>}
                        <div className="input-group">
                            <label htmlFor="username" className="label">Username</label>
                            <input
                                onChange={(event) => setUsername(event.target.value)}
                                type="text"
                                id="username"
                                name="username"
                                autoComplete="username"
                                placeholder="How should we address you?"
                                className="input"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="email" className="label">Email address</label>
                            <input
                                onChange={(event) => setEmail(event.target.value)}
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="input"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password" className="label">Password</label>
                            <input
                                onChange={(event) => setPassword(event.target.value)}
                                type="password"
                                id="password"
                                name="password"
                                autoComplete="new-password"
                                placeholder="Create a password"
                                className="input"
                                required
                            />
                        </div>

                        <button className="auth-submit" type="submit" disabled={submitting}>
                            {submitting ? "Creating account..." : "Create account"} {!submitting && <span aria-hidden="true">→</span>}
                        </button>
                    </form>

                    <p className="auth-form-footer">Already have an account? <Link to="/login">Sign in</Link></p>
                </div>
            </section>
        </main>
    );
};

export default Register;
