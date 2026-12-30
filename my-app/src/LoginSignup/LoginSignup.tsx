import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./loginstyle.css";
import Brand from "../Brand";
import { useAuth } from "../AuthContext";
import { account } from "../appwrite";

const LoginSignup: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const navigate = useNavigate();

  const { isAuthenticated, login, register } = useAuth();

  // Redirect authenticated users away from login page
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLoginSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    if (!loginEmail || !loginPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    const success = await login(loginEmail, loginPassword);
    setSubmitting(false);
    if (success) {
      navigate("/");
    } else {
      setErrorMsg("Invalid credentials. Please try again.");
    }
  };

  const handleForgotSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!forgotEmail) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    setForgotLoading(true);
    try {
      // Call Appwrite Client SDK to send recovery email
      await account.createRecovery({
        email: forgotEmail,
        url: `${window.location.origin}/reset-password`,
      });
      setSuccessMsg("Recovery email sent! Check your inbox.");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to request password recovery.");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleRegisterSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    if (!signupEmail || !signupPassword || !signupName) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    const success = await register(signupEmail, signupPassword, signupName);
    setSubmitting(false);
    if (success) {
      navigate("/");
    } else {
      setErrorMsg("Registration failed. Please make sure email is unique.");
    }
  };

  // Exactly one visible form heading is the page h1; the hidden form's is h2.
  const SignInHeading = (showForgot ? "h2" : isActive ? "h2" : "h1") as "h1" | "h2";
  const SignUpHeading = (isActive ? "h1" : "h2") as "h1" | "h2";

  return (
    <div className="loginWrap">
      <img className="hill" src="/Assets/reading-hill.png" fetchPriority="high" alt="A reader and a sleeping cat above a seaside village" />
      <div className="auth-layout">
        <div className={`auth-sheet ${isActive ? "active" : ""}`} id="container">
          <Brand light />
          <div className="form-container sign-up" inert={!isActive}>
            <form onSubmit={handleRegisterSubmit}>
              <SignUpHeading>Create Account</SignUpHeading>
              {errorMsg && isActive && (
                <p className="form-error" role="alert">
                  {errorMsg}
                </p>
              )}
              <label htmlFor="signup-name">
                Name
              </label>
              <input
                id="signup-name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />
              <label htmlFor="signup-email">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
              <label htmlFor="signup-password">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="Choose a password"
                autoComplete="new-password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
              <label htmlFor="signup-role">Sign up as</label>
              <select id="signup-role" aria-describedby="role-note">
                <option value="reader">Reader</option>
                <option value="author">Author</option>
              </select>
              <p className="role-note" id="role-note">This demo doesn’t save your role.</p>
              <button className="button" type="submit" disabled={submitting}>
                {submitting ? "Creating account…" : "Sign Up"}
              </button>
            </form>
          </div>

          <div className="form-container sign-in" inert={isActive}>
            {showForgot ? (
              <form onSubmit={handleForgotSubmit}>
                <h1>Forgot Password</h1>
                {errorMsg && (
                  <p className="form-error" role="alert">
                    {errorMsg}
                  </p>
                )}
                {successMsg && (
                  <p className="form-success" role="status">
                    {successMsg}
                  </p>
                )}
                <label htmlFor="forgot-email">
                  Email
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  disabled={forgotLoading}
                />
                <button className="button" type="submit" disabled={forgotLoading}>
                  {forgotLoading ? "Sending..." : "Send Reset Link"}
                </button>
                <button
                  type="button"
                  className="text-action"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowForgot(false);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                >
                  Back to Sign In
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit}>
                <SignInHeading>Welcome back</SignInHeading>
                <p className="auth-note">Sign in to continue reading.</p>
                {errorMsg && !isActive && (
                  <p className="form-error" role="alert">
                    {errorMsg}
                  </p>
                )}
                <label htmlFor="login-email">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
                <label htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="Your password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="text-action forgot-link"
                  disabled={submitting}
                  onClick={(e) => {
                    e.preventDefault();
                    setShowForgot(true);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                >
                  Forgot your password?
                </button>
                <button className="button" type="submit" disabled={submitting}>
                  {submitting ? "Signing in…" : "Sign In"}
                </button>
              </form>
            )}
          </div>

          <div className="toggle-container" hidden={showForgot}>
            <div className="toggle">
              <div className="toggle-panel toggle-left" inert={!isActive}>
                <p>Already have an account?</p>
                <button
                  className="text-action"
                  disabled={submitting}
                  onClick={() => {
                    setIsActive(false);
                    setErrorMsg("");
                  }}
                  id="login"
                >
                  Sign In
                </button>
              </div>
              <div className="toggle-panel toggle-right" inert={isActive}>
                <p>Don’t have an account?</p>
                <button
                  className="text-action"
                  disabled={submitting}
                  onClick={() => {
                    setIsActive(true);
                    setErrorMsg("");
                  }}
                  id="register"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
