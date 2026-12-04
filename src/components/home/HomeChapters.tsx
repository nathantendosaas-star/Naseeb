import { Link } from "react-router-dom";
import { cars } from "../../data/cars";
import { trackEvent } from "../../lib/trackEvent";
import { getGitHubAssetUrl } from "../../lib/githubAssets";

const fieldNotes = [
  {
    title: "Smart density",
    body: "Build up when the site and its surroundings support it. Access, circulation, daylight and the scale of neighbouring buildings belong in the same conversation.",
    image: "/assets/realestate/apartments/IMG-20260408-WA0007 (1).jpg",
    alt: "Masembe apartment development concept",
    caption: "Masembe Real Estate · Residential development",
    ratio: "field-image-wide",
  },
  {
    title: "Eco-density",
    body: "Natural light, ventilation, efficient lighting choices, shade and shared spaces are considered as part of how a building works every day.",
    image: "/assets/realestate/construction/IMG-20260408-WA0010 (1).jpg",
    alt: "Construction and development work from the Masembe archive",
    caption: "Masembe Real Estate · Development archive",
    ratio: "field-image-tall",
  },
  {
    title: "A site-led strategy",
    body: "The location, access, surrounding activity and intended use should shape whether a residential, commercial or mixed-use brief makes sense.",
    image: "/assets/realestate/plaza/TikVideo.App_7604206572641799442_2.jpeg",
    alt: "Commercial property imagery from the Masembe archive",
    caption: "Masembe Real Estate · Commercial portfolio",
    ratio: "field-image-wide",
  },
];

const featuredCarIds = ["rolls-royce-cullinan", "gle-350d", "bentley-gt", "bmw-7-series"];
const featuredCars = featuredCarIds
  .map((id) => cars.find((car) => car.id === id))
  .filter((car): car is NonNullable<typeof car> => Boolean(car));

export function GroupIntroduction() {
  return (
    <section className="group-introduction" aria-labelledby="group-introduction-title">
      <p className="chapter-kicker">MASEMBE GROUP / KAMPALA, UGANDA</p>
      <div className="group-introduction-grid">
        <h2 id="group-introduction-title">One group.<br />Three areas of purpose.</h2>
        <div>
          <p>Masembe Group brings together businesses and initiatives shaped around how people live, move and participate in the world around them.</p>
          <p>Through Masembe Real Estate, GRID MOTORS and Masembe Foundation, the group connects property development, automotive sourcing and a wider commitment to community.</p>
        </div>
      </div>
      <div className="group-introduction-links">
        <Link to="/property"><span>01</span> Masembe Real Estate <b>↗</b></Link>
        <Link to="/cars"><span>02</span> GRID MOTORS <b>↗</b></Link>
        <Link to="/initiatives"><span>03</span> Our initiatives <b>↗</b></Link>
      </div>
    </section>
  );
}

export function FoundationChapter() {
  return (
    <section className="foundation-chapter" aria-labelledby="foundation-chapter-title">
      <div className="foundation-chapter-copy">
        <p className="chapter-kicker">MASEMBE GROUP / OUR INITIATIVES</p>
        <h2 id="foundation-chapter-title">Beyond business.<br />Towards a greater purpose.</h2>
        <p>Meaningful progress extends beyond the businesses we build. Through Masembe Foundation, we recognise the importance of dignity, opportunity and inclusion for vulnerable children, orphans and children with disabilities.</p>
        <Link className="survey-button survey-button-outline-light" to="/initiatives">Discover our initiatives <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="foundation-chapter-note">
        <span>MASEMBE FOUNDATION</span>
        <p>Success means more when it creates opportunities for others.</p>
      </div>
    </section>
  );
}

export function EstateChapter() {
  return (
    <section className="estate-chapter" aria-labelledby="estate-heading">
      <div className="chapter-layout">
        <div className="chapter-intro">
          <p className="chapter-kicker"><span className="peg peg-estate" /> Masembe Real Estate</p>
          <h2 id="estate-heading">Build up.<br />Think further.</h2>
          <p className="chapter-lede">Smart density, everyday environmental considerations and development shaped around the site.</p>
          <Link className="survey-button" to="/property"><span className="peg peg-estate" /> Explore the property approach</Link>
        </div>
        <div className="field-notes">
          {fieldNotes.map((note) => (
            <article className="field-note" key={note.title}>
              <img className={note.ratio} src={getGitHubAssetUrl(note.image)} alt={note.alt} loading="lazy" decoding="async" width="1200" height="800" />
              <p className="image-caption">{note.caption}</p>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MotorsChapter() {
  return (
    <section className="motors-chapter" aria-labelledby="motors-heading">
      <div className="motors-inner">
        <div className="motors-heading">
          <p className="chapter-kicker"><span className="peg peg-motors" /> Grid Motors</p>
          <h2 id="motors-heading">The vehicle that fits your brief.</h2>
          <p>A vehicle choice carries more than a specification sheet. We bring the brief, available information and next steps into one clear conversation.</p>
        </div>
        {featuredCars.length > 0 ? (
          <div className="starting-grid">
            {featuredCars.map((car, index) => (
              <Link
                className={"starting-grid-card starting-grid-card-" + (index + 1)}
                to={"/cars/inventory/" + car.id}
                key={car.id}
              >
                <span className="car-slot">
                  <img src={getGitHubAssetUrl(car.image)} alt={car.year + " " + car.make + " " + car.model} loading="lazy" decoding="async" width="900" height="1125" />
                </span>
                <span className="car-card-copy">
                  <strong>{car.year} {car.make} {car.model}</strong>
                  <span>{car.specs?.engine || (car.specs?.hp ? car.specs.hp + " hp" : car.hp + " hp")}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="showroom-empty">Showroom updates are on the way. Message us for what is available.</p>
        )}
        <div className="route-steps" aria-label="How Grid Motors works">
          <article><span>1</span><h3>Source</h3><p>Clarify the brief. Share the vehicle, specification and priorities that matter to you.</p></article>
          <article><span>2</span><h3>Configure</h3><p>Review the available options and confirm the details that fit your requirements.</p></article>
          <article><span>3</span><h3>Deliver</h3><p>Understand the route to delivery, including the steps and details that need to be confirmed.</p></article>
        </div>
        <Link className="survey-button survey-button-dark" to="/cars"><span className="peg peg-motors" /> Discover Grid Motors</Link>
      </div>
    </section>
  );
}

export function ClosingStatement({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section className="closing-statement">
      <div className="closing-inner">
        <h2>Building spaces. Connecting people. Creating opportunities.</h2>
        <div className="closing-actions">
          <a
            className="survey-button survey-button-light"
            href="https://wa.me/256750508658?text=Hello%20Masembe%20Group%2C%20I%27d%20like%20to%20make%20an%20enquiry."
            target="_blank"
            rel="noreferrer"
            onClick={() => void trackEvent("whatsapp_click", { source: "closing_statement" })}
          >
            <span className="peg peg-estate" /> Message us on WhatsApp
          </a>
          <button className="survey-button survey-button-outline-light" onClick={onEnquire}>Send an enquiry</button>
        </div>
      </div>
    </section>
  );
}
