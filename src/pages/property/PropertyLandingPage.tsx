import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import OptimizedImage from "../../components/OptimizedImage";
import { properties } from "../../data/properties";

const fieldNotes = [
  { title: "Build with the plot", body: "We look at what a site can support, then shape the development around the land, the surrounding area and the people who will use it.", image: "/assets/new_re/IMG-20260408-WA0007.jpg", alt: "Masembe residential development concept", caption: "Masembe Real Estate · Residential development", ratio: "property-note-wide" },
  { title: "From ground to structure", body: "The work is visible at every stage: site preparation, construction and the decisions that turn a drawing into a usable place.", image: "/assets/new_re/IMG-20260408-WA0012.jpg", alt: "Concrete being poured during construction work", caption: "Masembe Real Estate · Construction", ratio: "property-note-tall" },
  { title: "A place in the city", body: "Residential and commercial spaces should respond to how Kampala is growing, making careful use of land without losing sight of everyday life.", image: "/assets/new_re/IMG-20260408-WA0024.jpg", alt: "Architectural rendering of a modern Masembe residential building", caption: "Masembe Real Estate · Architectural concept", ratio: "property-note-wide" },
];
const collectionRoutes = [
  { id: "luxury-apartments", path: "/property/luxury", label: "Residential", description: "Homes and apartment concepts." },
  { id: "construction-portfolio", path: "/property/ongoing", label: "Developments", description: "Work in progress and construction." },
  { id: "commercial-plaza", path: "/property/commercial", label: "Commercial", description: "Commercial and mixed-use spaces." },
  { id: "innovation-plans", path: "/property/future", label: "Future concepts", description: "Ideas and architectural concepts." },
];

export default function PropertyLandingPage() {
  return (
    <main className="property-page">
      <SEO title="Masembe Real Estate | Developments in Kampala" description="Explore Masembe Real Estate's residential, commercial and development work in Kampala, Uganda." canonical="/property" />
      <div className="premium-vertical-track premium-vertical-track-estate">
      <section className="property-hero property-hero-premium">
        <div className="property-hero-copy">
          <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Real Estate · Kampala, Uganda</p>
          <h1>Space with<br />a longer view.</h1>
          <p>We look beyond the plot itself—at how a place will be used, how it sits within its surroundings and what the next decision needs to make clear.</p>
          <div className="vertical-actions">
            <Link to="/property/projects" className="vertical-button vertical-button-dark">Explore the collection</Link>
            <Link to="/contact" className="vertical-text-link">Discuss a site or opportunity</Link>
          </div>
        </div>
        <figure className="property-hero-figure">
          <OptimizedImage src="/assets/new_re/IMG-20260408-WA0007.jpg" alt="Masembe residential development concept" priority className="property-hero-image" />
          <figcaption>Residential development · Masembe Real Estate</figcaption>
        </figure>
        <span className="property-hero-side-note">Land / Design / Development</span>
      </section>
      </div>
      <section className="property-intro">
        <div className="property-intro-title">
          <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> The approach</p>
          <h2>Start with the site.<br />Understand the setting.</h2>
        </div>
        <p className="property-intro-copy">A property decision is shaped by more than a drawing. Location, intended use, access, project stage and the needs of future occupants all matter. We make those considerations part of the conversation from the beginning.</p>
      </section>
      <section className="property-fieldnotes">
        <div className="property-section-heading"><p className="vertical-eyebrow">Field notes</p><h2>Read the place as a whole.</h2></div>
        <div className="property-note-grid">
          {fieldNotes.map((note) => (
            <article className="property-note" key={note.title}>
              <div className={note.ratio}><OptimizedImage src={note.image} alt={note.alt} className="property-note-image" /></div>
              <p className="property-caption">{note.caption}</p><h3>{note.title}</h3><p>{note.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="property-collections">
        <div className="property-section-heading"><p className="vertical-eyebrow">The collection</p><h2>Find the work that fits your question.</h2></div>
        <div className="property-collection-list">
          {collectionRoutes.map((item) => {
            const project = properties.find((property) => property.id === item.id);
            if (!project) return null;
            return (
              <Link className="property-collection-row" to={item.path} key={item.id}>
                <div className="property-collection-image"><OptimizedImage src={project.image} alt={project.name} /></div>
                <div className="property-collection-copy"><span>{item.label}</span><h3>{project.name}</h3><p>{item.description}</p></div>
                <span className="property-collection-open" aria-hidden="true">↗</span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="property-closing">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Start a conversation</p>
        <h2>Have a place or opportunity in mind?</h2>
        <div className="vertical-actions">
          <a className="vertical-button vertical-button-light" href="https://wa.me/256750508658?text=Hello%20Masembe%20Real%20Estate%2C%20I%27d%20like%20to%20discuss%20a%20property%20project." target="_blank" rel="noreferrer">Message the team</a>
          <Link className="vertical-text-link vertical-text-link-light" to="/contact">Send an enquiry</Link>
        </div>
      </section>
    </main>
  );
}
