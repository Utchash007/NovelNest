import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Brand from "../Brand";
import { account } from "../appwrite";

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleResetSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters long.");
      return;
    }

    // Extract userId and secret from URL query params
    const searchParams = new URLSearchParams(window.location.search);
    const userId = searchParams.get("userId");
    const secret = searchParams.get("secret");

    if (!userId || !secret) {
      setErrorMsg("Invalid or expired password reset link.");
      return;
    }

    setLoading(true);
    try {
      await account.updateRecovery({ userId, secret, password });
      setSuccessMsg("Password reset successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loginWrap">
      <img className="hill" src="/Assets/reading-hill.png" alt="" fetchPriority="high" />
      <div className="auth-layout">
        <div className="auth-sheet">
          <Brand light />
          {successMsg ? (
            <div role="status">
              <h1>Success</h1>
              <p className="form-success">{successMsg}</p>
              <button className="button" onClick={() => navigate("/login")}>Go to Login</button>
            </div>
          ) : (
            <form onSubmit={handleResetSubmit}>
              <h1>Reset Password</h1>
              <p className="auth-note">
                Use at least 8 characters.
              </p>
              {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}

              <label htmlFor="new-password">New password</label>
              <input id="new-password" autoComplete="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                aria-label="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <label htmlFor="confirm-password">Confirm new password</label>
              <input id="confirm-password" autoComplete="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm New Password"
                aria-label="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />

              <div className="show-password">
                <input
                  type="checkbox"
                  id="show-password-checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <label htmlFor="show-password-checkbox">
                  Show Password
                </label>
              </div>

              <button className="button" type="submit" disabled={loading}>
                {loading ? "Resetting..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
