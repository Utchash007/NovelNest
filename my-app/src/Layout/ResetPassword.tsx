import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
      setSuccessMsg("Password has been reset successfully.");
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
      <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div className="form-container" style={{ width: "100%", padding: "40px" }}>
          {successMsg ? (
            <div style={{ textAlign: "center" }}>
              <h1 style={{ color: "var(--color-success)", marginBottom: "20px" }}>Success</h1>
              <p style={{ fontSize: "16px", marginBottom: "30px", color: "var(--color-ink-2)" }}>{successMsg}</p>
              <button 
                onClick={() => navigate("/login")} 
                style={{ 
                  padding: "12px 24px", 
                  backgroundColor: "var(--color-success)", 
                  color: "var(--color-paper)", 
                  border: "none", 
                  borderRadius: "4px", 
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}
              >
                Go to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleResetSubmit}>
              <h1>Reset Password</h1>
              <p style={{ color: "var(--color-muted)", fontSize: "14px", marginBottom: "20px" }}>
                Enter your new secure password below.
              </p>
              {errorMsg && <p role="alert" style={{ color: "var(--color-error)", fontSize: "14px", marginBottom: "15px" }}>{errorMsg}</p>}
              
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                aria-label="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                style={{ width: "100%", padding: "10px", margin: "8px 0" }}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm New Password"
                aria-label="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                style={{ width: "100%", padding: "10px", margin: "8px 0" }}
              />

              <div style={{ display: "flex", alignItems: "center", margin: "10px 0", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  id="show-password-checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  style={{ marginRight: "8px", width: "auto" }}
                />
                <label htmlFor="show-password-checkbox" style={{ fontSize: "14px", userSelect: "none", cursor: "pointer", color: "var(--color-muted)" }}>
                  Show Password
                </label>
              </div>
              
              <button type="submit" disabled={loading} style={{ marginTop: "20px", width: "100%" }}>
                {loading ? "Resetting..." : "Update Password"}
              </button>
            </form>
          )}
          <form onSubmit={handleResetSubmit}>
            <h2>Reset Password</h2>
            <p style={{ color: "var(--color-muted)", fontSize: "14px", marginBottom: "20px" }}>
              Enter your new secure password below.
            </p>
            {errorMsg && <p role="alert" style={{ color: "var(--color-error)", fontSize: "14px", marginBottom: "15px" }}>{errorMsg}</p>}
            {successMsg && <p role="status" style={{ color: "var(--color-success)", fontSize: "14px", marginBottom: "15px" }}>{successMsg}</p>}
            
            <input
              type="password"
              placeholder="New Password"
                aria-label="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading || !!successMsg}
              style={{ width: "100%", padding: "10px", margin: "8px 0" }}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
                aria-label="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading || !!successMsg}
              style={{ width: "100%", padding: "10px", margin: "8px 0" }}
            />
            
            <button type="submit" disabled={loading || !!successMsg} style={{ marginTop: "20px" }}>
              {loading ? "Resetting..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
