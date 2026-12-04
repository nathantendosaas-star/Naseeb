import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import OptimizedImage from "../../components/OptimizedImage";
import { cars } from "../../data/cars";

const featuredIds = ["rolls-royce-cullinan", "bentley-gt", "gle-350d", "bmw-7-series"];
const featuredCars = featuredIds.map((id) => cars.find((car) => car.id === id)).filter((car): car is NonNullable<typeof car> => Boolean(car));

export default function CarLandingPage() {
  const heroCar = featuredCars[0];
  return (
    <main className="motors-page">
      <SEO title="Grid Motors | Vehicle sourcing and delivery" description="Explore the Grid Motors collection and vehicle sourcing service in Kampala, Uganda." canonical="/cars" />
      <div className="premium-vertical-track premium-vertical-track-motors">
      <section className="motors-hero motors-hero-premium">
        <div className="motors-hero-copy">
          <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · Kampala, Uganda</p>
          <h1>Find the car.<br /><span>We handle the rest.</span></h1>
          <p>From a considered showroom selection to a vehicle sourced to your brief, Grid Motors takes you from first enquiry to delivery.</p>
          <div className="vertical-actions">
            <Link to="/cars/inventory" className="vertical-button vertical-button-light">Explore inventory</Link>
            <Link to="/cars/import" className="vertical-text-link vertical-text-link-light">Source a vehicle</Link>
          </div>
        </div>
        {heroCar && <figure className="motors-hero-figure"><OptimizedImage src={heroCar.image} alt={heroCar.year + " " + heroCar.make + " " + heroCar.model} priority className="motors-hero-image"  /><figcaption>{heroCar.year} {heroCar.make} {heroCar.model}</figcaption></figure>}
        <span className="motors-hero-side-note">Source / Configure / Deliver</span>
      </section>
      </div>
      <section className="motors-collection">
        <div className="motors-section-heading"><p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> The starting grid</p><h2>Selected vehicles.</h2><p>Explore a selection from the current vehicle catalogue. Availability and specifications are shown from the existing vehicle records.</p></div>
        <div className="motors-grid">
          {featuredCars.map((car, index) => (
            <Link className={"motors-car-card motors-car-card-" + (index + 1)} to={"/cars/inventory/" + car.id} key={car.id}>
              <div className="motors-car-image"><OptimizedImage src={car.image} alt={car.year + " " + car.make + " " + car.model} /></div>
              <div className="motors-car-meta"><span>{car.year}</span><span>{car.status}</span></div>
              <h3>{car.make} {car.model}</h3><p>{car.specs?.engine || (car.specs?.hp ? car.specs.hp + " hp" : car.hp + " hp")}</p>
            </Link>
          ))}
        </div>
        <div className="motors-collection-link"><Link to="/cars/inventory" className="vertical-button vertical-button-outline-light">View all inventory</Link></div>
      </section>
      <section className="motors-process">
        <div className="motors-process-heading"><p className="vertical-eyebrow vertical-eyebrow-light">A clear route</p><h2>From request<br />to road.</h2></div>
        <div className="motors-process-steps">
          <article><span>1</span><h3>Source</h3><p>Tell us the vehicle you have in mind. We search through our sourcing network.</p></article>
          <article><span>2</span><h3>Configure</h3><p>Confirm the specification, finish and options that fit your brief.</p></article>
          <article><span>3</span><h3>Deliver</h3><p>We coordinate the process through to delivery and handover.</p></article>
        </div>
      </section>
      <section className="motors-closing">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors</p>
        <h2>Tell us what<br />you are looking for.</h2>
        <div className="vertical-actions">
          <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20Grid%20Motors%2C%20I%27d%20like%20help%20finding%20a%20vehicle." target="_blank" rel="noreferrer">Start on WhatsApp</a>
          <Link to="/cars/import" className="vertical-text-link vertical-text-link-light">Explore vehicle sourcing</Link>
        </div>
      </section>
    </main>
  );
}
