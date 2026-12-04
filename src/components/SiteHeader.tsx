import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

type Division = "estate" | "motors" | "foundation";

const configurations = {
  estate: {
    name: "Masembe Real Estate",
    short: "Real Estate",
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
    short: "GRID MOTORS",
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
    short: "Foundation",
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
  short: string;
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

  return (
    <header className={`division-header division-header-${config.marker}`}>
      <div className="division-header-main">
        <Link to={config.home} className="division-brand" aria-label={`${config.name} home`} onClick={() => setOpen(false)}>
          <span className="division-brand-marker" aria-hidden="true" />
          <span className="division-brand-name">{config.name}</span>
        </Link>
        <nav className="division-nav" aria-label={`${config.name} navigation`}>
          {config.links.map((item) => (
            <Link key={item.to} to={item.to} aria-current={pathname === item.to ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div className="division-header-actions">
          <Link className="division-enquire" to="/contact">Enquire <span aria-hidden="true">↗</span></Link>
          <button className="division-menu-toggle" type="button" aria-expanded={open} aria-controls="division-mobile-nav" onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div className="division-parent-link">
        <Link to="/">← Masembe Group</Link>
        <span>Part of Masembe Group of Companies</span>
      </div>
      <nav id="division-mobile-nav" className={`division-mobile-nav ${open ? "is-open" : ""}`} aria-label={`${config.name} mobile navigation`} aria-hidden={!open}>
        {config.links.map((item) => (
          <Link key={item.to} to={item.to} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{item.label}<span aria-hidden="true">↗</span></Link>
        ))}
        <Link to="/" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Masembe Group home <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
