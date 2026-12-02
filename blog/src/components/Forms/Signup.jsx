import { useState } from "react";
import { useSignup } from "../../hooks/useAuth";
import { TriangleExclamationPoint } from "lucide-react";

export default function Signup({ toggleForm }) {
  const { signup, loading, error, fieldErrors } = useSignup();
  const [userData, setUserData] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [passwordFocused, setPasswordFocused] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await signup(userData);
    toggleForm();
  }

  if (loading) return <h2>Loading...</h2>;

  return (
    <form id="signup" className="auth-form" onSubmit={handleSubmit}>
      {error && <p>{error}</p>}
      <legend>Sign Up</legend>
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "name") && (
          <span className="field-error">
            <TriangleExclamationPoint size={16} />
            {fieldErrors.find((err) => err.path === "name").msg}
          </span>
        )}
        <label htmlFor="name">Name (optional) </label>
        <input
          type="text"
          name="name"
          id="name"
          onChange={handleChange}
          placeholder="John Doe"
        />
      </div>
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "username") && (
          <span className="field-error">
            <TriangleExclamationPoint size={16} />
            {fieldErrors.find((err) => err.path === "username").msg}
          </span>
        )}
        <label htmlFor="username">
          <span>*</span>Username: (8 - 15 characters)
        </label>
        <input
          type="text"
          name="username"
          id="username"
          onChange={handleChange}
          required
          minLength={8}
          maxLength={15}
          placeholder="John_123"
        />
      </div>
      <div className="form-row">
        {fieldErrors && fieldErrors.some((err) => err.path === "password") && (
          <span className="field-error">
            <TriangleExclamationPoint size={16} />
            {fieldErrors.find((err) => err.path === "password").msg}
          </span>
        )}
        <label htmlFor="password">
          <span>*</span>Password:
        </label>
        <input
          type="password"
          name="password"
          id="password"
          onChange={handleChange}
          required
          minLength={8}
          maxLength={25}
          placeholder="Enter Password"
          onFocus={() => setPasswordFocused(true)}
          onBlur={() => setPasswordFocused(false)}
        />
        {passwordFocused && (
          <ul>
            <li>8 - 25 characters</li>
            <li>One Uppercase Letter</li>
            <li>One Number</li>
          </ul>
        )}
      </div>
      <div className="form-row">
        {fieldErrors &&
          fieldErrors.some((err) => err.path === "confirmPassword") && (
            <span className="field-error">
              <TriangleExclamationPoint size={16} />
              {fieldErrors.find((err) => err.path === "confirmPassword").msg}
            </span>
          )}
        <label htmlFor="confirmPassword">
          <span>*</span>Confirm Password:{" "}
        </label>
        <input
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          onChange={handleChange}
          required
          minLength={8}
          maxLength={25}
          placeholder="Confirm Password"
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
