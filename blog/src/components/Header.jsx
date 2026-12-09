import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CurrentUserContext } from "../context/CurrentUserContext";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X } from "lucide-react";

export default function Header() {
  const { currentUser, logout } = useContext(CurrentUserContext);
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header>
      <a href="/">
        <h1>Save Room</h1>
      </a>
      <button
        className="nav-toggle"
        onClick={toggleMenu}
        aria-expanded={menuOpen ? "true" : "false"}
      >
        {menuOpen ? (
          <X aria-hidden="true" size={32} />
        ) : (
          <Menu aria-hidden="true" size={32} />
        )}
      </button>
      {currentUser ? (
        <nav>
          <ul className="nav" data-visible={menuOpen ? "true" : "false"}>
            <li>
              <ThemeToggle />
            </li>
            <li>
              <a href="https://blog-author-two.vercel.app" target="_blank">
                Save Room Studio
              </a>
            </li>
            <li>
              <a href={`/${currentUser.username}`}>{currentUser.username}</a>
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
          <ul className="nav" data-visible={menuOpen ? "true" : "false"}>
            <li>
              <ThemeToggle />
            </li>
            <li>
              <a href="https://blog-author-two.vercel.app">Save Room Studio</a>
            </li>
            <li>
              <Link to="/enter?activeForm=login">Log in</Link>
            </li>
            <li>
              <Link to="/enter?activeForm=signup">Sign up</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
