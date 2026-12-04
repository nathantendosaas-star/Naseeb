import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "../styles/foundation-editorial.css";

const focusAreas = [
  { number: "01", title: "Dignity", body: "Recognising each child as a person with worth, voice and individuality." },
  { number: "02", title: "Inclusion", body: "Believing that disability or circumstance should not determine whether a child can participate and belong." },
  { number: "03", title: "Opportunity", body: "Keeping education, care, encouragement and pathways to a fuller life at the centre of the conversation." },
];

export default function MasembeFoundationPage() {
  return (
    <main className="foundation-page foundation-editorial">
      <SEO siteName="Masembe Foundation" title="Dignity, Inclusion and Opportunity" description="Discover the purpose behind Masembe Foundation, a Masembe Group initiative focused on vulnerable children, orphans and children with disabilities in Uganda." canonical="/initiatives/masembe-foundation" />

      <section className="foundation-hero foundation-editorial-hero">
        <div className="foundation-hero-copy">
          <p className="vertical-eyebrow"><span className="foundation-marker" /> A Masembe Group initiative</p>
          <h1>Every child deserves<br /><em>to belong.</em></h1>
          <p>We believe meaningful progress extends beyond business. Masembe Foundation reflects a commitment to dignity, inclusion and opportunity for vulnerable children, orphans and children with disabilities.</p>
          <a className="foundation-scroll-link" href="#foundation-purpose">Discover our purpose <span aria-hidden="true">↓</span></a>
        </div>
        <figure className="foundation-hero-figure">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/0c/School_with_a_group_of_young_african_children_1.jpg"
            alt="A group of children together in a school setting"
            loading="lazy"
            decoding="async"
            width="1024"
            height="768"
          />
          <figcaption>
            <span>Illustrative community photograph</span>
            <span>Alex David Pratt · CC0 1.0</span>
          </figcaption>
        </figure>
        <p className="foundation-image-disclaimer">This licensed photograph is illustrative only. It does not depict or claim to document Masembe Foundation beneficiaries, programmes or activities.</p>
      </section>

      <section className="foundation-purpose" id="foundation-purpose">
        <div className="foundation-purpose-heading">
          <p className="vertical-eyebrow">The purpose</p>
          <h2>Opportunity should not be out of reach.</h2>
        </div>
        <div className="foundation-purpose-copy">
          <p>Masembe Foundation represents the group's charitable and community-oriented ambitions. Its public-facing focus is on children who may face barriers to care, participation and opportunity.</p>
          <p>We want the conversation to begin with people: listening to needs, respecting individual circumstances and recognising that inclusion is more than access—it is the chance to be seen, heard and involved.</p>
        </div>
      </section>

      <section className="foundation-focus">
        <div className="foundation-focus-heading">
          <p className="vertical-eyebrow">What guides the purpose</p>
          <h2>Three ideas.<br />One human principle.</h2>
        </div>
        <div className="foundation-focus-list">
          {focusAreas.map((area) => (
            <article className="foundation-focus-item" key={area.number}>
              <span>{area.number}</span>
              <div><h3>{area.title}</h3><p>{area.body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="foundation-integrity">
        <p className="vertical-eyebrow">A note on our journey</p>
        <h2>Purpose deserves honesty.</h2>
        <p>We will share programme details, partnerships and outcomes when they are confirmed. We will not use illustrative imagery or unverified figures as evidence of work completed. The intention is to build trust through clarity about what exists, what is planned and what comes next.</p>
      </section>

      <section className="foundation-closing foundation-editorial-closing">
        <p className="vertical-eyebrow"><span className="foundation-marker" /> Be part of the conversation</p>
        <h2>There is more to progress than business.</h2>
        <p>For enquiries about Masembe Foundation or its wider purpose, start a conversation with the Masembe Group team.</p>
        <div className="foundation-closing-actions">
          <Link className="foundation-contact-link" to="/contact">Contact Masembe Group <span aria-hidden="true">↗</span></Link>
          <Link className="foundation-return-link" to="/initiatives">Back to our initiatives</Link>
        </div>
      </section>
    </main>
  );
}
