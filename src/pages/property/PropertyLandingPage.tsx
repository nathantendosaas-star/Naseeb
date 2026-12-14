import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import OptimizedImage from "../../components/OptimizedImage";
import { properties } from "../../data/properties";
import "../../styles/property-philosophy.css";

const principles = [
  {
    number: "01",
    title: "Smart density",
    headline: "Build up. Make room for more.",
    body: "Where the setting supports it, a considered vertical approach can make better use of urban land. Height is only one part of the decision: access, circulation, daylight, privacy, services and the scale of neighbouring buildings matter too.",
    image: "/assets/new_re/IMG-20260408-WA0007.jpg",
    alt: "Architectural concept from the Masembe residential development archive",
    caption: "Masembe Real Estate · Residential development concept",
    imageClass: "property-principle-image-wide",
  },
  {
    number: "02",
    title: "Eco-density",
    headline: "Let light and air shape the plan.",
    body: "A more considered building begins with everyday conditions. Natural light, ventilation, efficient lighting choices, durable materials, shade and useful shared spaces belong in the design conversation from the start. They are design priorities—not a claim of certification or guaranteed energy performance.",
    image: "/assets/new_re/IMG-20260408-WA0012.jpg",
    alt: "Construction work from the Masembe Real Estate archive",
    caption: "Masembe Real Estate · Construction archive",
    imageClass: "property-principle-image-tall",
  },
  {
    number: "03",
    title: "Development strategy",
    headline: "Let the place inform the purpose.",
    body: "Residential, commercial and mixed-use possibilities should be considered against the location, access, surrounding activity, site constraints and the people a project is intended to serve. The right brief starts with the context—not a template.",
    image: "/assets/new_re/IMG-20260408-WA0024.jpg",
    alt: "Architectural rendering from the Masembe Real Estate concept archive",
    caption: "Masembe Real Estate · Architectural concept",
    imageClass: "property-principle-image-wide",
  },
];

const collectionRoutes = [
  { id: "luxury-apartments", path: "/property/luxury", label: "Residential", description: "Homes and apartment concepts." },
  { id: "construction-portfolio", path: "/property/ongoing", label: "Developments", description: "Work in progress and construction." },
  { id: "commercial-plaza", path: "/property/commercial", label: "Commercial", description: "Commercial and mixed-use spaces." },
  { id: "innovation-plans", path: "/property/future", label: "Future concepts", description: "Ideas and architectural concepts." },
];

export default function PropertyLandingPage() {
  return (
    <main className="property-page property-philosophy-page">
      <SEO
        title="Masembe Real Estate | Smart Density and Property Development in Kampala"
        description="Explore the Masembe Real Estate approach to smart density, eco-conscious design considerations and site-led residential, commercial and mixed-use development in Kampala, Uganda."
        canonical="/property"
      />

      <div className="property-philosophy-track">
        <section className="property-philosophy-hero" aria-labelledby="property-philosophy-title">
          <div className="property-philosophy-hero-copy">
            <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Real Estate · Kampala, Uganda</p>
            <h1 id="property-philosophy-title">Build with the site.<br /><span>Think beyond it.</span></h1>
            <p>Development is a series of connected decisions: how land is used, how a building feels to live and work in, and how its purpose fits the place around it.</p>
            <div className="property-philosophy-actions">
              <Link to="/property/projects" className="vertical-button vertical-button-dark">Explore the projects</Link>
              <a href="#development-principles" className="property-philosophy-text-link">Read our approach <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="property-philosophy-hero-image">
            <OptimizedImage src="/assets/new_re/IMG-20260408-WA0007.jpg" alt="Architectural concept from the Masembe residential development archive" priority className="property-philosophy-hero-img" />
            <figcaption><span>01 / The built environment</span><span>Masembe Real Estate</span></figcaption>
          </figure>
          <span className="property-philosophy-side-note">Land / Design / Development</span>
        </section>
      </div>

      <section className="property-philosophy-intro">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> A considered approach</p>
        <div>
          <h2>Good development is not one decision.</h2>
          <p>It is the relationship between the site, the building and the people who will use it. We bring three connected principles into that conversation—then let the specific context guide the brief.</p>
        </div>
      </section>

      <section className="property-principles" id="development-principles" aria-labelledby="property-principles-title">
        <div className="property-principles-heading">
          <p className="vertical-eyebrow">The development philosophy</p>
          <h2 id="property-principles-title">Three principles.<br />One connected brief.</h2>
        </div>
        <div className="property-principles-list">
          {principles.map((principle) => (
            <article className="property-principle" key={principle.number}>
              <div className="property-principle-meta">
                <span>{principle.number}</span>
                <p>{principle.title}</p>
              </div>
              <div className="property-principle-content">
                <figure className="property-principle-figure">
                  <div className={principle.imageClass}>
                    <OptimizedImage src={principle.image} alt={principle.alt} className="property-principle-image" />
                  </div>
                  <figcaption>{principle.caption}</figcaption>
                </figure>
                <div className="property-principle-copy">
                  <h3>{principle.headline}</h3>
                  <p>{principle.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="property-site-reading" aria-labelledby="property-site-reading-title">
        <div className="property-site-reading-heading">
          <p className="vertical-eyebrow">Before a plan takes shape</p>
          <h2 id="property-site-reading-title">Read the setting before drawing the answer.</h2>
        </div>
        <div className="property-site-reading-body">
          <p>Every opportunity has its own conditions. A useful first conversation considers what is known, what still needs to be checked and which questions should shape the next stage.</p>
          <div className="property-site-factors" aria-label="Site considerations">
            <span>Location and access</span>
            <span>Neighbouring context</span>
            <span>Intended use</span>
            <span>Light and ventilation</span>
            <span>Services and circulation</span>
            <span>Project stage</span>
          </div>
          <p className="property-site-note">These are considerations, not a promise that every site will support every development type. The brief must respond to the actual site and the checks it requires.</p>
        </div>
      </section>

      <section className="property-collections">
        <div className="property-section-heading"><p className="vertical-eyebrow">The collection</p><h2>Explore the work and ideas.</h2></div>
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

      <section className="property-closing property-philosophy-closing">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Start with a conversation</p>
        <h2>Have a site, a brief or a development question?</h2>
        <p>Share what you know. We can help clarify the questions and the next step.</p>
        <div className="vertical-actions">
          <a className="vertical-button vertical-button-light" href="https://wa.me/256750508658?text=Hello%20Masembe%20Real%20Estate%2C%20I%27d%20like%20to%20discuss%20a%20site%20or%20development%20opportunity." target="_blank" rel="noreferrer">Discuss an opportunity</a>
          <Link className="vertical-text-link vertical-text-link-light" to="/contact">Send an enquiry</Link>
        </div>
      </section>
    </main>
  );
}
