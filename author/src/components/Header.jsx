import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { Menu, X } from "lucide-react";

export default function Header() {
  const { user, setUser } = useContext(AuthContext);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);

  function toggleHamburger() {
    setHamburgerOpen(!hamburgerOpen);
  }

  function logout() {
    localStorage.clear();
    setUser(null);
    toggleHamburger();
  }

  return (
    <header>
      <h1 id="app-name">
        <a href="/">Save Room Studio</a>
      </h1>
      <button
        className="nav-toggle"
        onClick={toggleHamburger}
        aria-expanded={hamburgerOpen ? "true" : "false"}
      >
        {hamburgerOpen ? (
          <X aria-hidden="true" size={32} />
        ) : (
          <Menu aria-hidden="true" size={32} />
        )}
      </button>
      {user ? (
        <nav id="user-nav">
          <ul className="nav" data-visible={hamburgerOpen ? "true" : "false"}>
            <li>
              <ThemeToggle />
            </li>
            <li>
              <a href="https://blog-ten-tan-16.vercel.app" target="_blank">
                Save Room
              </a>
            </li>
            <li>
              <Link to="/account" onClick={toggleHamburger}>
                Account
              </Link>
            </li>
            <li>
              <Link to="/write" onClick={toggleHamburger}>
                Create
              </Link>
            </li>
            <li>
              <a href="/enter" onClick={logout}>
                Logout
              </a>
            </li>
          </ul>
        </nav>
      ) : (
        <nav>
          <ul className="nav" data-visible={hamburgerOpen ? "true" : "false"}>
            <li>
              <ThemeToggle />
            </li>
            <li>
              <a href="https://blog-ten-tan-16.vercel.app" target="_blank">
                Save Room
              </a>
            </li>
            <li>
              <Link to="/enter?activeForm=login">Login</Link>
            </li>
            <li>
              <Link to="/enter?activeForm=signup">Signup</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
