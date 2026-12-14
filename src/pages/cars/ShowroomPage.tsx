import { useMemo } from "react";
import { Link } from "react-router-dom";
import { cars as staticCars } from "../../data/cars";
import type { Car } from "../../data/cars";
import { useFirestoreCollection } from "../../hooks/useFirestore";
import OptimizedImage from "../../components/OptimizedImage";
import SEO from "../../components/SEO";

const featuredIds = ["rolls-royce-cullinan", "bentley-gt", "bmw-7-series", "gle-350d", "range-rover-vogue", "mercedes-g-class"];

export default function ShowroomPage() {
  const { data: firestoreCars = [] } = useFirestoreCollection<Car>("cars");
  const allCars = useMemo(() => {
    const byId = new Map<string, Car>();
    staticCars.forEach((car) => byId.set(car.id, car));
    firestoreCars.forEach((car) => byId.set(car.id, car));
    return Array.from(byId.values());
  }, [firestoreCars]);
  const featured = useMemo(() => {
    const selected = featuredIds.map((id) => allCars.find((car) => car.id === id)).filter((car): car is Car => Boolean(car));
    return selected.length ? selected : allCars.slice(0, 6);
  }, [allCars]);

  return (
    <main className="showroom-page">
      <SEO title="Grid Motors Showroom | Selected Vehicles" description="Explore selected vehicles from the Grid Motors showroom in Kampala, Uganda." canonical="/cars/showroom" />
      <section className="showroom-heading">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · Showroom</p>
        <h1>Selected<br />vehicles.</h1>
        <p>Take time with the design, specification and character of each vehicle. Open a listing to review its available details and begin a conversation with the team.</p>
        <Link to="/cars/inventory" className="vertical-button vertical-button-light">Compare all vehicles</Link>
      </section>
      <section className="showroom-grid">
        {featured.map((car, index) => (
          <Link className={"showroom-card showroom-card-" + (index + 1)} to={`/cars/inventory/${car.id}`} key={car.id}>
            <div className="showroom-card-image"><OptimizedImage src={car.image} alt={`${car.year} ${car.make} ${car.model}`} /></div>
            <p className="showroom-card-meta"><span>{car.year}</span><span>{car.status}</span></p>
            <h2>{car.make} {car.model}</h2>
            <p className="showroom-card-spec">{car.specs?.engine || `${car.hp} hp`}</p><p className="showroom-card-price">{car.price}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
