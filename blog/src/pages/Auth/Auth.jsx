import { useState } from "react";
import Login from "../../components/Forms/Login";
import Signup from "../../components/Forms/Signup";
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
        <p>Join the conversation about game and web development.</p>
      </section>
      <section id="auth">
        <div className="form-switch">
          <button
            className={activeForm === "login" ? "active" : undefined}
            onClick={toggleActiveForm}
          >
            Log in
          </button>
          <button
            className={activeForm === "signup" ? "active" : undefined}
            onClick={toggleActiveForm}
          >
            Sign up
          </button>
        </div>
        {activeForm === "login" ? <Login /> : <Signup />}
      </section>
    </div>
  );
}
