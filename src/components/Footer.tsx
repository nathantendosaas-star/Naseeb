import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return null;
  const division = pathname.startsWith("/property") ? "estate" : pathname.startsWith("/cars") ? "motors" : pathname.startsWith("/initiatives") ? "foundation" : "group";
  if (division !== "group") {
    const config = division === "estate"
      ? { name: "Masembe Real Estate", home: "/property", links: [["Overview", "/property"], ["Projects", "/property/projects"], ["Ongoing", "/property/ongoing"], ["Commercial", "/property/commercial"], ["Knowledge Hub", "/knowledge/"]], note: "Property development and urban opportunities.", marker: "estate" }
      : division === "motors"
        ? { name: "GRID MOTORS", home: "/cars", links: [["Overview", "/cars"], ["Showroom", "/cars/showroom"], ["Inventory", "/cars/inventory"], ["Import & sourcing", "/cars/import"], ["Knowledge Hub", "/knowledge/"]], note: "Vehicle sourcing, importing and delivery.", marker: "motors" }
        : { name: "Masembe Foundation", home: "/initiatives/masembe-foundation", links: [["Foundation", "/initiatives/masembe-foundation"], ["Our initiatives", "/initiatives"], ["About the group", "/about"], ["Knowledge Hub", "/knowledge/"]], note: "A wider commitment to community, dignity and inclusion.", marker: "foundation" };
    return (
      <footer className={"division-footer division-footer-" + config.marker}>
        <div className="division-footer-main">
          <div><Link to={config.home} className="division-footer-brand">{config.name}</Link><p>{config.note}</p></div>
          <nav aria-label={config.name + " footer navigation"}>{config.links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
          <div className="division-footer-contact"><span>Start a conversation</span><a href="https://wa.me/256750508658">WhatsApp</a><a href="tel:+256750508658">+256 750 508 658</a></div>
        </div>
        <div className="division-footer-bottom"><Link to="/">A Masembe Group company</Link><span>© {new Date().getFullYear()} Masembe Group</span></div>
      </footer>
    );
  }
  return (
    <footer className="title-block-footer">
      <section className="footer-narrative" aria-labelledby="footer-narrative-title">
        <div>
          <p className="footer-narrative-kicker">Masembe Group · Kampala, Uganda</p>
          <h2 id="footer-narrative-title">Building spaces. Connecting people. Creating opportunities.</h2>
        </div>
        <p className="footer-narrative-copy">Masembe Group brings together property development, automotive sourcing and wider community initiatives. Each has its own purpose and experience, connected by a shared group identity.</p>
      </section>
      <div className="title-block-grid">
        <section className="title-block-cell title-block-project">
          <span>Project</span>
          <strong>Masembe Group of Companies</strong>
        </section>
        <section className="title-block-cell">
          <span>Divisions</span>
          <strong>Masembe Real Estate</strong>
          <strong>GRID MOTORS</strong>
          <strong>Masembe Foundation</strong>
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
          <Link to="/cars">GRID MOTORS</Link>
          <Link to="/initiatives">Our initiatives</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/knowledge/">Knowledge Hub</Link>
        </section>
      </div>
      <div className="title-block-bottom">
        <span>© {new Date().getFullYear()} Masembe Group</span>
        <Link to="/admin">Admin portal</Link>
      </div>
    </footer>
  );
}
