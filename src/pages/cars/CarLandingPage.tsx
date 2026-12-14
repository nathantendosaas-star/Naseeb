import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import OptimizedImage from "../../components/OptimizedImage";
import { cars } from "../../data/cars";
import "../../styles/motors-sourcing.css";

const featuredIds = ["rolls-royce-cullinan", "bentley-gt", "gle-350d", "bmw-7-series"];
const featuredCars = featuredIds.map((id) => cars.find((car) => car.id === id)).filter((car): car is NonNullable<typeof car> => Boolean(car));

export default function CarLandingPage() {
  const heroCar = featuredCars[0];
  return (
    <main className="motors-page motors-sourcing-page">
      <SEO title="GRID MOTORS | Vehicle sourcing and delivery" description="Explore the GRID MOTORS vehicle collection and understand the sourcing, import and delivery journey in Kampala, Uganda." canonical="/cars" />
      <div className="premium-vertical-track premium-vertical-track-motors">
        <section className="motors-hero motors-hero-premium">
          <div className="motors-hero-copy">
            <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> GRID MOTORS · Kampala, Uganda</p>
            <h1>Find the right fit.<br /><span>Then move with clarity.</span></h1>
            <p>A vehicle choice is more than a model and a price. Define the brief, review the available information and understand the steps from enquiry to handover.</p>
            <div className="vertical-actions">
              <Link to="/cars/inventory" className="vertical-button vertical-button-light">Explore vehicles</Link>
              <Link to="/cars/import" className="vertical-text-link vertical-text-link-light">Understand sourcing</Link>
            </div>
          </div>
          {heroCar && <figure className="motors-hero-figure"><OptimizedImage src={heroCar.image} alt={heroCar.year + " " + heroCar.make + " " + heroCar.model} priority className="motors-hero-image" /><figcaption>{heroCar.year} {heroCar.make} {heroCar.model}</figcaption></figure>}
          <span className="motors-hero-side-note">Brief / Review / Handover</span>
        </section>
      </div>

      <section className="motors-collection">
        <div className="motors-section-heading"><p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> The starting grid</p><h2>A selection worth considering.</h2><p>Explore selected vehicles from the catalogue. Listings are a starting point: confirm current availability, exact specification, condition and terms with the team before making a decision.</p></div>
        <div className="motors-grid">
          {featuredCars.map((car, index) => (
            <Link className={"motors-car-card motors-car-card-" + (index + 1)} to={"/cars/inventory/" + car.id} key={car.id}>
              <div className="motors-car-image"><OptimizedImage src={car.image} alt={car.year + " " + car.make + " " + car.model} /></div>
              <div className="motors-car-meta"><span>{car.year}</span><span>{car.status}</span></div>
              <h3>{car.make} {car.model}</h3><p>{car.specs?.engine || (car.specs?.hp ? car.specs.hp + " hp" : car.hp + " hp")}</p><p className="motors-car-price">{car.price}</p>
            </Link>
          ))}
        </div>
        <div className="motors-collection-link"><Link to="/cars/inventory" className="vertical-button vertical-button-outline-light">View all inventory</Link></div>
      </section>

      <section className="motors-process motors-process-editorial">
        <div className="motors-process-heading"><p className="vertical-eyebrow vertical-eyebrow-light">A clear route</p><h2>From first brief<br />to handover.</h2><p>Every vehicle has its own details. A clear process makes room to check them before you commit.</p></div>
        <div className="motors-process-steps">
          <article><span>01</span><h3>Define the brief</h3><p>Share the make, model, year, specification and priorities you have in mind.</p></article>
          <article><span>02</span><h3>Review the details</h3><p>Confirm availability, condition information, specification and the terms that apply to the vehicle.</p></article>
          <article><span>03</span><h3>Plan the next step</h3><p>Understand the relevant sourcing, import or local handover arrangements before proceeding.</p></article>
        </div>
        <div className="motors-process-action"><Link to="/cars/import" className="motors-import-link">Explore the sourcing and import journey</Link></div>
      </section>

      <section className="motors-closing">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> GRID MOTORS</p>
        <h2>Tell us what matters<br />in your next vehicle.</h2>
        <div className="vertical-actions">
          <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20GRID%20MOTORS%2C%20I%27d%20like%20help%20finding%20a%20vehicle." target="_blank" rel="noreferrer">Start on WhatsApp</a>
          <Link to="/cars/import" className="vertical-text-link vertical-text-link-light">Explore vehicle sourcing</Link>
        </div>
      </section>
    </main>
  );
}
