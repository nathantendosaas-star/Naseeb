import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="title-block-footer">
      <section className="footer-narrative" aria-labelledby="footer-narrative-title">
        <div>
          <p className="footer-narrative-kicker">Masembe Group · Kampala, Uganda</p>
          <h2 id="footer-narrative-title">A more considered way to move through the world.</h2>
        </div>
        <p className="footer-narrative-copy">Property shapes where life happens. Mobility shapes how it moves. We bring both disciplines together with a focus on clear information, thoughtful choices and conversations that begin with what matters to you.</p>
      </section>
      <div className="title-block-grid">
        <section className="title-block-cell title-block-project">
          <span>Project</span>
          <strong>Masembe Group of Companies</strong>
        </section>
        <section className="title-block-cell">
          <span>Divisions</span>
          <strong>Masembe Real Estate</strong>
          <strong>Grid Motors</strong>
        </section>
        <section className="title-block-cell">
          <span>Contact</span>
          <a href="https://wa.me/256750508658">WhatsApp</a>
          <a href="tel:+256750508658">+256 750 508 658</a>
          <a href="mailto:naseebmasembe10@gmail.com">naseebmasembe10@gmail.com</a>
        </section>
        <section className="title-block-cell">
          <span>Established</span>
          <strong>2024</strong>
        </section>
        <section className="title-block-cell">
          <span>Location</span>
          <strong>Plot 30 Jinja Road, Conrad House</strong>
          <strong>Kampala, Uganda</strong>
        </section>
        <section className="title-block-cell title-block-links">
          <span>Navigate</span>
          <Link to="/property">Real estate</Link>
          <Link to="/cars">Motors</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </section>
      </div>
      <div className="title-block-bottom">
        <span>© {new Date().getFullYear()} Masembe Group</span>
        <Link to="/admin">Admin portal</Link>
      </div>
    </footer>
  );
}
