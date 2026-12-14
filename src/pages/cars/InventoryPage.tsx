import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { cars as staticCars } from "../../data/cars";
import type { Car } from "../../data/cars";
import { useFirestoreCollection } from "../../hooks/useFirestore";
import { useDebounce } from "../../hooks/useDebounce";
import OptimizedImage from "../../components/OptimizedImage";
import SEO from "../../components/SEO";

const parsePrice = (price: string) => Number(price.replace(/[^0-9]/g, "")) || 0;

export default function InventoryPage() {
  const { data: firestoreCars = [] } = useFirestoreCollection<Car>("cars");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All makes");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [maxHp, setMaxHp] = useState(1000);
  const debouncedSearch = useDebounce(searchQuery, 250);

  const allCars = useMemo(() => {
    const byId = new Map<string, Car>();
    staticCars.forEach((car) => byId.set(car.id, car));
    firestoreCars.forEach((car) => byId.set(car.id, car));
    return Array.from(byId.values());
  }, [firestoreCars]);

  const brands = useMemo(() => Array.from(new Set(allCars.map((car) => car.make))).sort(), [allCars]);
  const absoluteMaxPrice = useMemo(() => Math.max(...allCars.map((car) => parsePrice(car.price)), 1), [allCars]);
  const absoluteMaxHp = useMemo(() => Math.max(...allCars.map((car) => car.hp || 0), 1), [allCars]);

  useEffect(() => setMaxPrice(absoluteMaxPrice), [absoluteMaxPrice]);
  useEffect(() => setMaxHp(absoluteMaxHp), [absoluteMaxHp]);

  const filteredCars = useMemo(() => allCars.filter((car) => {
    const query = debouncedSearch.trim().toLowerCase();
    const matchesSearch = !query || `${car.make} ${car.model} ${car.year}`.toLowerCase().includes(query);
    const matchesBrand = selectedBrand === "All makes" || car.make === selectedBrand;
    return matchesSearch && matchesBrand && parsePrice(car.price) <= maxPrice && (car.hp || 0) <= maxHp;
  }), [allCars, debouncedSearch, selectedBrand, selectedStatus, maxPrice, maxHp]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedBrand("All makes");
    setMaxPrice(absoluteMaxPrice);
    setMaxHp(absoluteMaxHp);
  };

  return (
    <main className="inventory-page">
      <SEO title="Vehicle Inventory | Grid Motors" description="Browse the Grid Motors vehicle inventory in Kampala, Uganda." canonical="/cars/inventory" />
      <section className="inventory-heading">
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · Vehicle selection</p>
        <div className="inventory-heading-row">
          <h1>Find your<br />next vehicle.</h1>
          <p>Start with the models and specifications that fit your brief. Open a vehicle to review the available information, then confirm the details that matter to ownership.</p>
        </div>
      </section>

      <section className="inventory-controls" aria-label="Filter vehicles">
        <label className="inventory-search">Find a vehicle<input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Make, model or year" /></label>
        <label className="inventory-brand">Make<select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)}><option>All makes</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}</select></label>
        <label className="inventory-status">Availability<select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}><option>All statuses</option><option>Available</option><option>In Transit</option><option>Sold</option></select></label>
        <label className="inventory-range">Maximum listed price <output>${maxPrice.toLocaleString("en-US")}</output><input type="range" min="0" max={absoluteMaxPrice} step={Math.max(1000, Math.round(absoluteMaxPrice / 100))} value={Math.min(maxPrice, absoluteMaxPrice)} aria-label="Maximum listed price in US dollars" onChange={(event) => setMaxPrice(Number(event.target.value))} /></label>
        <label className="inventory-range">Maximum power <output>{maxHp} hp</output><input type="range" min="0" max={absoluteMaxHp} step={5} value={Math.min(maxHp, absoluteMaxHp)} aria-label="Maximum engine power in horsepower" onChange={(event) => setMaxHp(Number(event.target.value))} /></label>
        <button type="button" className="inventory-reset" onClick={resetFilters}>Reset filters</button>
      </section>

      <div className="inventory-result-count" role="status" aria-live="polite" aria-atomic="true">{filteredCars.length} {filteredCars.length === 1 ? "vehicle" : "vehicles"} found</div>
      {filteredCars.length ? (
        <section className="inventory-grid">
          {filteredCars.map((car) => (
            <Link className="inventory-card" to={`/cars/inventory/${car.id}`} key={car.id}>
              <div className="inventory-card-image"><OptimizedImage src={car.image} alt={`${car.year} ${car.make} ${car.model}`} /></div>
              <div className="inventory-card-meta"><span>{car.year}</span><span>{car.status}</span></div>
              <h2>{car.make}<br />{car.model}</h2>
              <div className="inventory-card-specs"><span>{car.specs?.engine || `${car.hp} hp`}</span><strong>{car.price}</strong></div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="inventory-empty"><h2>No matching vehicles.</h2><p>Try widening your filters or clearing your search.</p><button type="button" onClick={resetFilters}>Clear filters</button></div>
      )}
    </main>
  );
}
