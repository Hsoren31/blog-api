import { useContext } from "react";
import { Link } from "react-router-dom";
import { CurrentUserContext } from "../context/CurrentUserContext";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  const { currentUser, logout } = useContext(CurrentUserContext);

  return (
    <header>
      <a href="/">
        <h1>Blog</h1>
      </a>
      <nav>
        <ul>
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a href="https://blog-author-two.vercel.app" target="_blank">
              Author
            </a>
          </li>
          {currentUser && (
            <li>
              <a href={`/${currentUser.username}`}>{currentUser.username}</a>
            </li>
          )}
          {currentUser ? (
            <li>
              <a href="/login" onClick={logout}>
                Logout
              </a>
            </li>
          ) : (
            <>
              <li>
                <a href="/login">Login</a>
              </li>
              <li>
                <a href="/signup">Signup</a>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
