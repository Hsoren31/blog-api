import { useState } from "react";
import Login from "../../components/LoginForm";
import Signup from "../../components/SignupForm";
import "./Auth.css";

export default function Auth() {
  const [activeForm, setActiveForm] = useState("login");

  function toggleActiveForm() {
    if (activeForm === "login") {
      setActiveForm("signup");
    } else {
      setActiveForm("login");
    }
  }

  return (
    <div id="auth-page">
      <section id="welcome">
        <h1>Pull up a chair.</h1>
        <p>Join the conversation about game and web development</p>
      </section>
      <section id="auth-forms">
        <div className="form-switch">
          <button
            onClick={toggleActiveForm}
            className={activeForm === "login" ? "active" : undefined}
          >
            Log in
          </button>
          <button
            onClick={toggleActiveForm}
            className={activeForm === "signup" ? "active" : undefined}
          >
            Sign up
          </button>
        </div>
        {activeForm === "login" ? (
          <Login />
        ) : (
          <Signup switchForms={toggleActiveForm} />
        )}
      </section>
    </div>
  );
}
