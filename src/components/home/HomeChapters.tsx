import { Link } from "react-router-dom";
import { cars } from "../../data/cars";
import { trackEvent } from "../../lib/trackEvent";
import { getGitHubAssetUrl } from "../../lib/githubAssets";

const fieldNotes = [
  {
    title: "Space with a longer view",
    body: "The value of a site is not only its size. It is how thoughtfully the space can serve the people who will live, work or gather there.",
    image: "/assets/realestate/apartments/IMG-20260408-WA0007 (1).jpg",
    alt: "Masembe apartment development photography",
    caption: "Masembe Real Estate · Apartment portfolio",
    ratio: "field-image-wide",
  },
  {
    title: "Design for everyday use",
    body: "Light, circulation and the relationship between rooms and shared areas shape how a development feels long after the first impression.",
    image: "/assets/realestate/construction/IMG-20260408-WA0010 (1).jpg",
    alt: "Construction and development work from the Masembe archive",
    caption: "Masembe Real Estate · Development archive",
    ratio: "field-image-tall",
  },
  {
    title: "Read the wider setting",
    body: "A project belongs to its surroundings. Location, access and intended use should be understood together—not treated as separate details.",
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

export function EstateChapter() {
  return (
    <section className="estate-chapter" aria-labelledby="estate-heading">
      <div className="chapter-layout">
        <div className="chapter-intro">
          <p className="chapter-kicker"><span className="peg peg-estate" /> Masembe Real Estate</p>
          <h2 id="estate-heading">Built up, not out.</h2>
          <p className="chapter-lede">For people thinking carefully about where life and work take place.</p>
          <Link className="survey-button" to="/property"><span className="peg peg-estate" /> Explore the property collection</Link>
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
        <h2>Two considered decisions. One group.</h2>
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
