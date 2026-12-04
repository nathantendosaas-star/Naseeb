import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function MasembeFoundationPage() {
  return (
    <main className="foundation-page">
      <SEO siteName="Masembe Foundation" title="Masembe Foundation | Community and Inclusion in Uganda" description="Learn about Masembe Foundation, the charitable and community-oriented initiative of Masembe Group, with a focus on vulnerable children, orphans and children with disabilities." canonical="/initiatives/masembe-foundation" />
      <section className="foundation-hero">
        <p className="vertical-eyebrow">A Masembe Group initiative</p>
        <h1>Beyond business.<br />Towards a greater purpose.</h1>
        <p>At Masembe Group, we believe that meaningful progress extends beyond the businesses we build. Through our wider initiatives, we recognise the importance of supporting communities, creating opportunities and contributing to a better future for those who need it most.</p>
      </section>
      <section className="foundation-story">
        <div className="foundation-story-heading">
          <p className="vertical-eyebrow">01 / The Foundation</p>
          <h2>Every child deserves dignity, opportunity and belonging.</h2>
        </div>
        <div className="foundation-story-copy">
          <p>Masembe Foundation represents the group's charitable and community-oriented ambitions. Its public-facing mission centres on supporting vulnerable children, orphans and children with disabilities, recognising that every child deserves dignity, opportunity and the chance to participate fully in society.</p>
          <p>Creating meaningful change begins with recognising people, understanding their needs and supporting initiatives that make a difference. Our wider community focus reflects a commitment to compassion, inclusion and the belief that progress should reach beyond commercial success.</p>
        </div>
      </section>
      <section className="foundation-closing">
        <p className="vertical-eyebrow">A wider purpose</p>
        <h2>Success means more when it creates opportunities for others.</h2>
        <Link to="/initiatives">Explore our initiatives <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
