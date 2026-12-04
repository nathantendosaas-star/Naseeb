import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function InitiativesPage() {
  return (
    <main className="initiatives-page">
      <SEO siteName="Masembe Group" title="Our Initiatives" description="Discover the wider initiatives of Masembe Group, including the community-oriented ambitions of Masembe Foundation in Uganda." canonical="/initiatives" />
      <section className="initiatives-hero">
        <p className="vertical-eyebrow">Masembe Group · Our initiatives</p>
        <h1>Beyond business.<br />Towards a greater purpose.</h1>
        <p>Meaningful progress extends beyond the businesses we build. Our wider initiatives reflect an interest in supporting communities, creating opportunities and contributing to a better future.</p>
      </section>
      <section className="initiatives-foundation">
        <div className="initiatives-foundation-copy">
          <p className="vertical-eyebrow">01 / Community and inclusion</p>
          <h2>Masembe Foundation</h2>
          <p>Masembe Foundation represents the group's charitable and community-oriented ambitions. Its public-facing mission centres on supporting vulnerable children, orphans and children with disabilities, recognising that every child deserves dignity, opportunity and the chance to participate fully in society.</p>
          <Link className="vertical-button vertical-button-dark" to="/initiatives/masembe-foundation">Discover the Foundation <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="initiatives-foundation-note">
          <span className="initiatives-note-marker" aria-hidden="true" />
          <p>Success means more when it creates opportunities for others.</p>
        </div>
      </section>
      <section className="initiatives-closing">
        <p>Part of a wider story.</p>
        <Link to="/">Return to Masembe Group <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
