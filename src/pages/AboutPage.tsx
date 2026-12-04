import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";

export default function AboutPage() {
  return (
    <main className="about-page">
      <SEO
        title="About Masembe Group of Companies"
        description="Learn about Masembe Group, its Masembe Real Estate and GRID MOTORS divisions, and its wider community initiatives in Uganda."
        canonical="/about"
      />
      <section className="about-hero">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Group of Companies · Established 2024</p>
        <h1>Building spaces.<br /><span>Connecting people. Creating opportunities.</span></h1>
        <p>Masembe Group is a parent company connecting property development, automotive sourcing and wider community initiatives. Each area has its own focus and experience, connected by a shared group identity.</p>
      </section>
      <section className="about-story">
        <div className="about-story-image">
          <OptimizedImage src="/assets/new_re/IMG-20260408-WA0007.jpg" alt="Masembe residential development concept" priority />
          <p>Masembe Real Estate · Development concept</p>
        </div>
        <div className="about-story-copy">
          <p className="vertical-eyebrow">The group</p>
          <h2>Different work. A shared way of thinking.</h2>
          <p>Our work spans the places people live and work, the vehicles that help them move and initiatives that extend into community support. Each area has its own focus and customer journey, connected by a group that values clarity, useful information and considered decisions.</p>
          <p>Based in Kampala, we aim to make the path from first question to next step easier to understand—without pretending that every decision is the same.</p>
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
          <article className="about-division about-division-foundation">
            <div className="about-foundation-mark" aria-hidden="true">M</div>
            <div><p className="vertical-eyebrow">Community and inclusion</p><h3>Masembe Foundation</h3><p>A group initiative with a public-facing focus on vulnerable children, orphans and children with disabilities.</p><Link to="/initiatives/masembe-foundation">Discover the Foundation</Link></div>
          </article>
        </div>
      </section>
      <section className="about-contact">
        <p className="vertical-eyebrow vertical-eyebrow-light">Kampala, Uganda</p>
        <h2>Bring us the decision you are considering.</h2>
        <Link to="/contact" className="vertical-button vertical-button-light">Contact Masembe Group</Link>
      </section>
    </main>
  );
}
