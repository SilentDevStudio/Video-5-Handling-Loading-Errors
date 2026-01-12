import { useState } from "react";
import "./loginForm.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (!email.includes("@")) {
      return "Please enter a valid email address.";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }
    setIsSubmitting(true);
    try {
      // Simulated API request
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (password !== "123456") {
            reject(new Error("Invalid email or password"));
          }
          resolve(true);
        }, 1500);
      });
      setSuccess(true);

      setEmail("");
      setPassword("");
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="login-form">
      <h2>Login</h2>

      {/* Error message */}
      {error && <div className="error-message">{error}</div>}

      {/* Success message */}
      {success && <div className="success-message">Logged in Successfully</div>}

      <div className="form-group">
        <label htmlFor="">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          required
        />
        <label htmlFor="">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner />
            <span>Logging in...</span>
          </>
        ) : (
          "Sign in"
        )}
      </button>
    </form>
  );
}

/* -------- SPINNER ---------- */

function Spinner() {
  return <span className="spinner" />;
}
