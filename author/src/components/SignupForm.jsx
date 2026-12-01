import { useState } from "react";
import { useSignup } from "../hooks/useAuth";

export default function Signup({ switchForms }) {
  const { signup, loading, error, fieldErrors } = useSignup();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [showPasswordInstructions, setShowPasswordInstructions] =
    useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  async function submitSignup(e) {
    e.preventDefault();
    await signup(formData);
    switchForms();
  }

  const togglePasswordInstructionsVisibility = () => {
    setShowPasswordInstructions(!showPasswordInstructions);
  };

  return (
    <form id="signup" onSubmit={submitSignup}>
      <legend>Create your account</legend>
      <p>
        Required fields are followed by <span aria-label="required">*</span>
      </p>
      {error && <p>{error}</p>}
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "name") && (
          <span className="field-error">
            {fieldErrors.find((err) => err.path === "name").msg}
          </span>
        )}
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "username") && (
          <span className="field-error">
            {fieldErrors.find((err) => err.path === "username").msg}
          </span>
        )}
        <label htmlFor="username">
          Username <span aria-label="required">*</span> <br />
          <span>(8-15 characters)</span>
        </label>
        <input
          type="text"
          name="username"
          id="username"
          value={formData.username}
          onChange={handleChange}
          minLength="8"
          maxLength="15"
          required
        />
      </div>
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "password") && (
          <span className="field-error">
            {fieldErrors.find((err) => err.path === "password").msg}
          </span>
        )}
        <label htmlFor="password">
          Password <span aria-label="required">*</span>
        </label>
        <input
          type="password"
          name="password"
          id="password"
          value={formData.password}
          onChange={handleChange}
          minLength="8"
          maxLength="25"
          onFocus={togglePasswordInstructionsVisibility}
          onBlur={togglePasswordInstructionsVisibility}
          required
        />
        {showPasswordInstructions && (
          <ul>
            <li>8-25 characters</li>
            <li>One uppercase letter</li>
            <li>One number</li>
          </ul>
        )}
      </div>
      <div className="form-row">
        {fieldErrors &&
          fieldErrors.some((err) => err.path === "confirmPassword") && (
            <span className="field-error">
              {fieldErrors.find((err) => err.path === "confirmPassword").msg}
            </span>
          )}
        <label htmlFor="confirmPassword">
          Confirm Password <span aria-label="required">*</span>
        </label>
        <input
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          minLength="8"
          maxLength="25"
          required
        />
      </div>
      <button disabled={loading} type="submit">
        {loading ? "Loading" : "Create Account"}
      </button>
    </form>
  );
}
