import Login from "../../components/Forms/Login";
import Signup from "../../components/Forms/Signup";
import "./Auth.css";
import { useSearchParams } from "react-router-dom";

export default function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeForm =
    searchParams.get("activeForm") === "signup" ? "signup" : "login";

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
            onClick={() => {
              setSearchParams({ activeForm: "login" });
            }}
          >
            Log in
          </button>
          <button
            className={activeForm === "signup" ? "active" : undefined}
            onClick={() => {
              setSearchParams({ activeForm: "signup" });
            }}
          >
            Sign up
          </button>
        </div>
        {activeForm === "login" ? <Login /> : <Signup />}
      </section>
    </div>
  );
}
