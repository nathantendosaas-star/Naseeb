import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const services = [
  { title: "Vehicle wrapping", body: "Explore colour changes and protective wrap options for your vehicle. The team can discuss available finishes and suitability for your model." },
  { title: "Body kits and styling", body: "Discuss exterior styling options, fitment and the parts that suit your vehicle and intended finish." },
  { title: "Performance tuning", body: "Talk through tuning options and compatibility with your vehicle. Any expected changes should be confirmed against the specific engine and setup." },
];

export default function WorkshopPage() {
  return (
    <main className="workshop-page">
      <SEO title="Grid Workshop | Vehicle Styling and Tuning" description="Discuss vehicle wrapping, body styling and performance tuning with Grid Motors in Kampala." canonical="/cars/workshop" />
      <section className="workshop-hero">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · Workshop</p>
        <h1>Make the right<br />changes.</h1>
        <p>From a change of finish to a considered performance setup, begin with the vehicle, the outcome you want and the details that determine what is suitable.</p>
        <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20Grid%20Motors%2C%20I%27d%20like%20to%20ask%20about%20workshop%20services." target="_blank" rel="noreferrer">Ask about workshop services</a>
      </section>
      <section className="workshop-services">
        <div className="workshop-services-heading"><p className="vertical-eyebrow">Workshop services</p><h2>Clarity before the work begins.</h2></div>
        <div className="workshop-service-list">
          {services.map((service, index) => <article key={service.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{service.title}</h3><p>{service.body}</p></div><Link to="/contact">Enquire</Link></article>)}
        </div>
      </section>
      <section className="workshop-note">
        <h2>Tell us about your vehicle.</h2>
        <p>Share the make, model, year and the work you have in mind. The team can confirm availability, compatibility and the next step.</p>
        <Link to="/contact" className="vertical-button vertical-button-light">Contact Grid Motors</Link>
      </section>
    </main>
  );
}
