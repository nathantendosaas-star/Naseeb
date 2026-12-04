import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { cars as staticCars } from "../../data/cars";
import type { Car } from "../../data/cars";
import { useFirestoreDoc } from "../../hooks/useFirestore";
import { submitInquiry } from "../../hooks/useRealtimeDB";
import SEO from "../../components/SEO";
import MediaGallery from "../../components/MediaGallery";
import { toast } from "react-hot-toast";
import { trackEvent } from "../../lib/trackEvent";

type PreferredContact = "whatsapp" | "phone" | "email";

function CarDetailContent({ car }: { car: Car }) {
  const [preferredContact, setPreferredContact] = useState<PreferredContact>("whatsapp");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const whatsappMessage = encodeURIComponent(`Hello Grid Motors, I would like to enquire about the ${car.year} ${car.make} ${car.model}.`);
  const gallery = car.gallery?.length ? car.gallery : [car.image];
  const specs = [
    ["Engine", car.specs?.engine],
    ["Power", car.specs?.hp ? `${car.specs.hp} hp` : car.hp ? `${car.hp} hp` : undefined],
    ["Torque", car.specs?.torque],
    ["Acceleration", car.specs?.acceleration],
    ["Top speed", car.specs?.topSpeed],
    ["Transmission", car.specs?.transmission],
    ["Drivetrain", car.specs?.driveType || car.specs?.drivetrain],
    ["Fuel", car.specs?.fuelType],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if ((form.elements.namedItem("website") as HTMLInputElement | null)?.value) return;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const [firstName, ...lastName] = fullName.split(/\s+/);
    setIsSubmitting(true);
    try {
      await submitInquiry({
        firstName: firstName || "Unknown",
        lastName: lastName.join(" ") || "Unknown",
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || ""),
        message: String(data.get("message") || ""),
        preferredContact,
        itemType: "car",
        itemId: car.id,
        itemName: `${car.year} ${car.make} ${car.model}`,
        createdAt: new Date().toISOString(),
        status: "new",
      });
      void trackEvent("enquiry_submit", { itemType: "car", itemId: car.id, preferredContact });
      setSubmitSuccess(true);
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "There was an error submitting your enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="car-detail-page">
      <SEO title={`${car.make} ${car.model} | Grid Motors`} description={`View the ${car.year} ${car.make} ${car.model} at Grid Motors in Kampala.`} canonical={`/cars/inventory/${car.id}`} ogImage={car.image} />
      <section className="car-detail-heading">
        <Link to="/cars/inventory" className="detail-back-link">Back to inventory</Link>
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · {car.year} · {car.status}</p>
        <div className="car-detail-title-row"><h1>{car.make}<br /><span>{car.model}</span></h1><div><p>Listed price</p><strong>{car.price}</strong></div></div>
      </section>
      <section className="car-detail-content">
        <div className="car-detail-gallery"><MediaGallery images={gallery} alt={`${car.make} ${car.model}`} /></div>
        <aside className="car-detail-specs">
          <p className="vertical-eyebrow">Vehicle details</p>
          <dl>{specs.length ? specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>) : <p>Contact the team for the current specification sheet.</p>}</dl>
          <a className="vertical-button vertical-button-red" href={`https://wa.me/256750508658?text=${whatsappMessage}`} target="_blank" rel="noreferrer" onClick={() => void trackEvent("whatsapp_click", { source: "car_detail", itemId: car.id })}>Ask about this vehicle</a>
          <p className="car-detail-disclaimer">The listed information is a starting point. Confirm current availability, condition, history, specification and terms with the Grid Motors team before proceeding.</p>
        </aside>
      </section>
      <section className="car-detail-enquiry">
        <div><p className="vertical-eyebrow">Direct enquiry</p><h2>What would you like to confirm?</h2><p>Leave your details and the team will follow up using your preferred contact method.</p></div>
        <div className="car-detail-form-panel">
          {submitSuccess ? <div className="contact-success" role="status"><h3>Enquiry received.</h3><p>The Grid Motors team will be in touch.</p><button type="button" onClick={() => setSubmitSuccess(false)}>Send another enquiry</button></div> : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input className="contact-honeypot" type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
              <label>Full name<input name="fullName" required autoComplete="name" /></label>
              <div className="contact-form-row"><label>Email<input type="email" name="email" required autoComplete="email" /></label><label>Phone<input type="tel" name="phone" required autoComplete="tel" /></label></div>
              <fieldset><legend>Preferred contact</legend>{(["whatsapp", "phone", "email"] as PreferredContact[]).map((method) => <label key={method}><input type="radio" name="preferredContact" checked={preferredContact === method} onChange={() => setPreferredContact(method)} />{method}</label>)}</fieldset>
              <label>Message<textarea name="message" rows={4} required defaultValue={`I am interested in the ${car.year} ${car.make} ${car.model}. Please share more details.`} /></label>
              <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default function CarDetailPage() {
  const { id } = useParams();
  const { data: firestoreCar, isLoading } = useFirestoreDoc<Car>("cars", id || "");
  const car = firestoreCar || staticCars.find((item) => item.id === id);
  if (!car && isLoading) return <main className="car-detail-loading">Loading vehicle details…</main>;
  if (!car) return <main className="car-detail-loading"><h1>Vehicle not found</h1><Link to="/cars/inventory">Back to inventory</Link></main>;
  return <CarDetailContent car={car} />;
}
