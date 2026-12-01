import { useState } from "react";
import { useLogin } from "../hooks/useAuth";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();
  const { loading, error, fieldErrors, login } = useLogin();
  const [userCredentials, setUserCredentials] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserCredentials((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  async function submitLogin(e) {
    e.preventDefault();
    await login(userCredentials);
    navigate("/");
  }

  return (
    <>
      <form id="login" onSubmit={submitLogin}>
        <legend>Welcome Back</legend>
        {error && <p className="field-error">{error}</p>}
        {Array.isArray(fieldErrors) && (
          <ul>
            {fieldErrors.map((err) => (
              <li className="field-error">{err.msg}</li>
            ))}
          </ul>
        )}
        <div className="form-row">
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            name="username"
            id="username"
            value={userCredentials.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            value={userCredentials.password}
            onChange={handleChange}
            required
          />
        </div>
        <button disabled={loading} type="submit">
          {loading ? "Loading" : "Log in"}
        </button>
      </form>
    </>
  );
}
