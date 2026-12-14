import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

type Division = "estate" | "motors" | "foundation";

const configurations = {
  estate: {
    name: "Masembe Real Estate",
    marker: "estate",
    home: "/property",
    links: [
      { label: "Overview", to: "/property" },
      { label: "Projects", to: "/property/projects" },
      { label: "Ongoing", to: "/property/ongoing" },
      { label: "Commercial", to: "/property/commercial" },
      { label: "Future concepts", to: "/property/future" },
      { label: "Contact", to: "/contact" },
    ],
  },
  motors: {
    name: "GRID MOTORS",
    marker: "motors",
    home: "/cars",
    links: [
      { label: "Overview", to: "/cars" },
      { label: "Showroom", to: "/cars/showroom" },
      { label: "Inventory", to: "/cars/inventory" },
      { label: "Import & sourcing", to: "/cars/import" },
      { label: "Workshop", to: "/cars/workshop" },
      { label: "Contact", to: "/contact" },
    ],
  },
  foundation: {
    name: "Masembe Foundation",
    marker: "foundation",
    home: "/initiatives/masembe-foundation",
    links: [
      { label: "Our initiatives", to: "/initiatives" },
      { label: "Masembe Foundation", to: "/initiatives/masembe-foundation" },
      { label: "About the group", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
} satisfies Record<Division, {
  name: string;
  marker: string;
  home: string;
  links: { label: string; to: string }[];
}>;

export default function SiteHeader() {
  const { pathname } = useLocation();
  const division: Division = pathname.startsWith("/property")
    ? "estate"
    : pathname.startsWith("/cars")
      ? "motors"
      : "foundation";
  const config = configurations[division];
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileNavRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !mobileNavRef.current) return;
      const focusable = Array.from(mobileNavRef.current.querySelectorAll<HTMLElement>("a[href]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isCurrent = (to: string) => pathname === to || (to !== config.home && pathname.startsWith(to + "/"));
  const closeMenu = () => setOpen(false);

  return (
    <header ref={headerRef} className={`division-header division-header-${config.marker}`}>
      <div className="division-header-main">
        <Link to={config.home} className="division-brand" aria-label={`${config.name} home`} onClick={closeMenu}>
          <span className="division-brand-marker" aria-hidden="true" />
          <span className="division-brand-name">{config.name}</span>
        </Link>
        <nav className="division-nav" aria-label={`${config.name} navigation`}>
          {config.links.map((item) => (
            <Link key={item.to} to={item.to} aria-current={isCurrent(item.to) ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div className="division-header-actions">
          <Link className="division-enquire" to="/contact" onClick={closeMenu}>Enquire</Link>
          <button ref={triggerRef} className="division-menu-toggle" type="button" aria-expanded={open} aria-controls="division-editorial-navigation" aria-label={open ? "Close division navigation" : "Open division navigation"} onClick={() => setOpen((value) => !value)}>
            <span>{open ? "Close" : "Discover"}</span>
            <span className="nav-trigger-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
      <div className="division-parent-link">
        <Link to="/" onClick={closeMenu}>Masembe Group</Link>
        <span>Part of Masembe Group of Companies</span>
      </div>
      <nav ref={mobileNavRef} id="division-editorial-navigation" className={`editorial-navigation division-editorial-navigation ${open ? "is-open" : ""}`} aria-label={`${config.name} navigation`} aria-hidden={!open} inert={!open}>
        <div className="editorial-nav-top"><span className="editorial-nav-eyebrow">{config.name}</span><span className="editorial-nav-location">Masembe Group <span className="peg peg-estate" /></span></div>
        <div className="editorial-nav-main">
          <div className="editorial-nav-intro"><span className="editorial-nav-index">A MASEMBE GROUP DIVISION</span><p>Explore the work.<br />Understand the offering.<br />Start a conversation.</p></div>
          <div className="editorial-nav-links">
            {config.links.map((item) => (
              <Link key={item.to} to={item.to} onClick={closeMenu} className={`editorial-nav-link ${isCurrent(item.to) ? "is-active" : ""}`} tabIndex={open ? 0 : -1} aria-current={isCurrent(item.to) ? "page" : undefined}>
                <span className="editorial-nav-link-copy"><span className="editorial-nav-title">{item.label}</span></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="editorial-nav-bottom"><span>PART OF MASEMBE GROUP OF COMPANIES</span><Link to="/" onClick={closeMenu} tabIndex={open ? 0 : -1}>Return to Masembe Group</Link></div>
      </nav>
    </header>
  );
}
