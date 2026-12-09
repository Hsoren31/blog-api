import Login from "../../components/LoginForm";
import Signup from "../../components/SignupForm";
import "./Auth.css";
import { useSearchParams } from "react-router";

export default function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeForm =
    searchParams.get("activeForm") === "signup" ? "signup" : "login";

  return (
    <div id="auth-page">
      <section id="welcome">
        <h1>Pull up a chair.</h1>
        <p>Join the conversation about game and web development</p>
      </section>
      <section id="auth-forms">
        <div className="form-switch">
          <button
            onClick={() => {
              setSearchParams({ activeForm: "login" });
            }}
            className={activeForm === "login" ? "active" : undefined}
          >
            Log in
          </button>
          <button
            onClick={() => {
              setSearchParams({ activeForm: "signup" });
            }}
            className={activeForm === "signup" ? "active" : undefined}
          >
            Sign up
          </button>
        </div>
        {activeForm === "login" ? (
          <Login />
        ) : (
          <Signup
            switchForms={() => {
              setSearchParams({ activeForm: "login" });
            }}
          />
        )}
      </section>
    </div>
  );
}
