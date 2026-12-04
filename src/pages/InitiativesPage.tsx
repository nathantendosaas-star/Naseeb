import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import "../styles/foundation-editorial.css";

export default function InitiativesPage() {
  return (
    <main className="initiatives-page foundation-editorial">
      <SEO siteName="Masembe Group" title="Our Initiatives" description="Discover the wider initiatives of Masembe Group, including the community-oriented purpose of Masembe Foundation in Uganda." canonical="/initiatives" />
      <section className="initiatives-hero initiatives-editorial-hero">
        <p className="vertical-eyebrow"><span className="foundation-marker" /> Masembe Group · Our initiatives</p>
        <h1>Beyond business.<br /><em>Towards a greater purpose.</em></h1>
        <p>Meaningful progress extends beyond the businesses we build. Our wider initiatives reflect an interest in dignity, inclusion and opportunity for people and communities.</p>
      </section>
      <section className="initiatives-foundation initiatives-feature">
        <div className="initiatives-foundation-copy">
          <p className="vertical-eyebrow">01 / Community and inclusion</p>
          <h2>Masembe Foundation</h2>
          <p>Masembe Foundation expresses the group's charitable and community-oriented purpose, with a focus on vulnerable children, orphans and children with disabilities. Its story begins with a simple principle: every child deserves dignity, opportunity and the chance to participate fully in society.</p>
          <Link className="vertical-button vertical-button-dark" to="/initiatives/masembe-foundation">Explore the Foundation <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="initiatives-foundation-note">
          <span className="foundation-marker" aria-hidden="true" />
          <p>Progress matters most when opportunity reaches beyond ourselves.</p>
        </div>
      </section>
      <section className="initiatives-closing">
        <p>One part of a wider story.</p>
        <Link to="/">Return to Masembe Group <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
