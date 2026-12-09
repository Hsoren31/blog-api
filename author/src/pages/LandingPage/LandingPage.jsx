import { Link } from "react-router";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <>
      <section id="hero">
        <div id="about">
          <p className="uppercase">For writers</p>
          <h2>Save your progress. Share what you learned.</h2>
          <p>
            Write, edit and manage your posts about game and web development,
            all in one place.
          </p>
          <div className="ctas">
            <Link to="/enter?activeForm=signup">Write a post</Link>
            <Link to="/enter?activeForm=login">Manage posts</Link>
          </div>
        </div>
        <div id="post-display">
          <div className="display-heading">
            <p>New Entry</p>
            <p>Draft</p>
          </div>
          <div className="display-content">
            <h3>[Your post title]</h3>
            <div className="tags">
              <p className="tag">game dev</p>
              <p className="tag">web dev</p>
            </div>
            <p>
              Start writing about what you built, what broke and what you
              learned.
            </p>
            <div className="skeleton-lines">
              <div className="skeleton-line"></div>
              <div className="skeleton-line"></div>
              <div className="skeleton-line"></div>
            </div>
          </div>
        </div>
      </section>
      <section id="visit">
        <div>
          <h2>Want to read what others are saying?</h2>
          <p>Take a breather and read what others are doing.</p>
        </div>
        <a className="visit" href="https://blog-ten-tan-16.vercel.app">
          Visit the Save Room
        </a>
      </section>
    </>
  );
}
