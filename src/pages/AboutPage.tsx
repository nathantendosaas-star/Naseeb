import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";

export default function AboutPage() {
  return (
    <main className="about-page">
      <SEO
        title="About Masembe Group | Real Estate and Grid Motors"
        description="Learn about Masembe Group of Companies, its real estate and automotive divisions, and its work in Kampala, Uganda."
        canonical="/about"
      />
      <section className="about-hero">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Group of Companies · Established 2024</p>
        <h1>One group.<br /><span>Two ways forward.</span></h1>
        <p>Masembe Group brings together real estate development and automotive services under one company, based in Kampala, Uganda.</p>
      </section>
      <section className="about-story">
        <div className="about-story-image">
          <OptimizedImage src="/assets/new_re/IMG-20260408-WA0007.jpg" alt="Masembe residential development concept" priority />
          <p>Masembe Real Estate · Development concept</p>
        </div>
        <div className="about-story-copy">
          <p className="vertical-eyebrow">The group</p>
          <h2>Built around practical ambition.</h2>
          <p>Our work sits across two connected areas of everyday life: the places people live and work, and the vehicles that help them move. Each division has its own focus, team and customer journey, supported by the Masembe Group identity.</p>
          <p>We are based in Kampala and work with customers who want a clear conversation, useful information and a dependable route from enquiry to next step.</p>
        </div>
      </section>
      <section className="about-divisions">
        <div className="about-section-heading">
          <p className="vertical-eyebrow">Our divisions</p>
          <h2>Different disciplines.<br />One standard of care.</h2>
        </div>
        <div className="about-division-grid">
          <article className="about-division about-division-estate">
            <OptimizedImage src="/assets/new_re/IMG-20260408-WA0024.jpg" alt="Masembe residential architecture concept" />
            <div><p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Real estate</p><h3>Masembe Real Estate</h3><p>Residential and commercial development, from project concepts and construction work to property enquiries.</p><Link to="/property">Explore real estate</Link></div>
          </article>
          <article className="about-division about-division-motors">
            <OptimizedImage src="/assets/Bentley Continental GT/main.jpg" alt="Vehicle from the Grid Motors collection" />
            <div><p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-motors" /> Automotive</p><h3>Grid Motors</h3><p>Vehicle selection, sourcing and import support, with a direct route to the showroom and sales team.</p><Link to="/cars">Explore Grid Motors</Link></div>
          </article>
        </div>
      </section>
      <section className="about-contact">
        <p className="vertical-eyebrow vertical-eyebrow-light">Kampala, Uganda</p>
        <h2>Start with a conversation.</h2>
        <Link to="/contact" className="vertical-button vertical-button-light">Contact Masembe Group</Link>
      </section>
    </main>
  );
}
