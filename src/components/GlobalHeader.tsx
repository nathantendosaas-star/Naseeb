import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Real estate", descriptor: "Understand the place. Consider its purpose.", to: "/property", number: "01", vertical: "estate" },
  { label: "Motors", descriptor: "A clearer route to the right vehicle.", to: "/cars", number: "02", vertical: "motors" },
  { label: "Our initiatives", descriptor: "Progress that reaches beyond business.", to: "/initiatives", number: "03", vertical: "group" },
  { label: "About", descriptor: "The group behind the work.", to: "/about", number: "04", vertical: "group" },
  { label: "Contact", descriptor: "Bring us the decision you are considering.", to: "/contact", number: "05", vertical: "group" },
];

export default function GlobalHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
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

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a[href]");
    document.body.style.overflow = "hidden";
    firstLink?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={"site-header " + (scrolled || !isHome || menuOpen ? "site-header-solid" : "site-header-clear site-header-home") + (menuOpen ? " menu-is-open" : "")}>
      <Link to="/" className="site-wordmark" aria-label="Masembe Group home" onClick={closeMenu}>Masembe<span>.</span></Link>
      <div className="header-actions">
        <button ref={triggerRef} type="button" className="nav-trigger" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
          <span className="nav-trigger-label">{menuOpen ? "Close" : "Discover"}</span>
          <span className="nav-trigger-icon" aria-hidden="true"><i /><i /></span>
        </button>
        <Link className="header-enquire" to="/contact">Enquire <span aria-hidden="true">↗</span></Link>
      </div>
      <nav ref={menuRef} id="site-navigation" className={"editorial-navigation" + (menuOpen ? " is-open" : "")} aria-label="Main navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="editorial-nav-top"><span className="editorial-nav-eyebrow">Masembe Group of Companies</span><span className="editorial-nav-location">Kampala, Uganda <span className="peg peg-estate" /></span></div>
        <div className="editorial-nav-main">
          <div className="editorial-nav-intro"><span className="editorial-nav-index">THE GROUP / KAMPALA</span><p>Building spaces.<br />Connecting people.<br />Creating opportunities.</p></div>
          <div className="editorial-nav-links">
            {links.map((link) => <Link key={link.to} to={link.to} onClick={closeMenu} className={"editorial-nav-link " + (activeVertical === link.vertical && link.vertical !== "group" ? "is-active" : "")} tabIndex={menuOpen ? 0 : -1}>
              <span className="editorial-nav-number">{link.number}</span><span className="editorial-nav-link-copy"><span className="editorial-nav-title">{link.label}</span><span className="editorial-nav-description">{link.descriptor}</span></span><span className="editorial-nav-arrow" aria-hidden="true">↗</span>
            </Link>)}
          </div>
        </div>
        <div className="editorial-nav-bottom"><span>PROPERTY · AUTOMOTIVE · COMMUNITY</span><a href="mailto:info@masembegroup.com">Make an enquiry <span aria-hidden="true">↗</span></a></div>
      </nav>
    </header>
  );
}
