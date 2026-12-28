import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./loginstyle.css";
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
    const success = await login(loginEmail, loginPassword);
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
    const success = await register(signupEmail, signupPassword, signupName);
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
    <div>
      <div className="loginWrap">
        <div className="img">
          <img src="/Assets/logo.png" width="150" height="80" alt="NovelNest logo" />
        </div>
        <div className={`container ${isActive ? "active" : ""}`} id="container">
          <div className="form-container sign-up" inert={!isActive}>
            <form onSubmit={handleRegisterSubmit}>
              <SignUpHeading>Create Account</SignUpHeading>
              {errorMsg && isActive && (
                <p className="form-error" role="alert">
                  {errorMsg}
                </p>
              )}
              <label className="visually-hidden" htmlFor="signup-name">
                Name
              </label>
              <input
                id="signup-name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />
              <label className="visually-hidden" htmlFor="signup-email">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
              <label className="visually-hidden" htmlFor="signup-password">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="Password"
                autoComplete="new-password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
              <label htmlFor="signup-role">Sign Up as:</label>
              <select id="signup-role">
                <option value="reader">Reader</option>
                <option value="author">Author</option>
              </select>
              <button type="submit">Sign Up</button>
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
                <label className="visually-hidden" htmlFor="forgot-email">
                  Email
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="Enter your Email"
                  autoComplete="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  disabled={forgotLoading}
                />
                <button type="submit" disabled={forgotLoading}>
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
                <SignInHeading>Sign In</SignInHeading>
                {errorMsg && !isActive && (
                  <p className="form-error" role="alert">
                    {errorMsg}
                  </p>
                )}
                <label className="visually-hidden" htmlFor="login-email">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
                <label className="visually-hidden" htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="text-action"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowForgot(true);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                >
                  Forget Your Password?
                </button>
                <button type="submit">Sign In</button>
              </form>
            )}
          </div>

          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left" inert={!isActive}>
                <h2>Welcome Back!</h2>
                <p>Enter your personal details to use all of site features</p>
                <button
                  className="hidden"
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
                <h2>Don’t have an account?</h2>
                <p>Register with your personal details to read novels</p>
                <button
                  className="hidden"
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
