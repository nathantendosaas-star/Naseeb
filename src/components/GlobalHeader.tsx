import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Real estate", to: "/property", vertical: "estate" },
  { label: "Motors", to: "/cars", vertical: "motors" },
  { label: "About", to: "/about", vertical: "group" },
  { label: "Contact", to: "/contact", vertical: "group" },
];

export default function GlobalHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = location.pathname === "/";
  const isMotors = location.pathname.startsWith("/cars");
  const isEstate = location.pathname.startsWith("/property");
  const activeVertical = isMotors ? "motors" : isEstate ? "estate" : "group";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [location.pathname]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className={"site-header " + (scrolled || !isHome ? "site-header-solid" : "site-header-clear site-header-home")}>
      <Link to="/" className="site-wordmark" aria-label="Masembe Group home">Masembe<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={"site-nav-link " + (activeVertical === link.vertical && link.vertical !== "group" ? "is-active" : "")}
          >
            {link.label}
            {activeVertical === link.vertical && link.vertical !== "group" && <span className={"nav-peg nav-peg-" + link.vertical} />}
          </Link>
        ))}
      </nav>
      <Link className="header-enquire" to="/contact">Enquire</Link>
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
          <Link to="/contact">Enquire</Link>
        </nav>
      )}
    </header>
  );
}
