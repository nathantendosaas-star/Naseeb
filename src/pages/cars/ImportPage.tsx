import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const steps = [
  { title: "Vehicle sourcing", body: "Share the make, model, year and specification you have in mind. The team will confirm what can be sourced." },
  { title: "Purchase and inspection", body: "Review the vehicle details and available inspection information before proceeding." },
  { title: "Shipping", body: "The team coordinates the shipping process and keeps you informed about the next steps." },
  { title: "Customs and clearance", body: "Get guidance on the documentation and clearance process for bringing the vehicle into Uganda." },
  { title: "Delivery", body: "Coordinate the final handover once the vehicle has arrived and the required process is complete." },
];

export default function ImportPage() {
  return (
    <main className="import-page">
      <SEO title="Vehicle Sourcing and Import | Grid Motors" description="Explore Grid Motors vehicle sourcing and import support for customers in Kampala, Uganda." canonical="/cars/import" />
      <section className="import-hero">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> Grid Motors · Sourcing and logistics</p>
        <h1>From brief<br />to arrival.</h1>
        <p>Vehicle sourcing involves more than finding the right model. Start with your requirements, then understand the review, logistics and delivery steps before making a commitment.</p>
        <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20Grid%20Motors%2C%20I%27d%20like%20to%20discuss%20sourcing%20and%20importing%20a%20vehicle." target="_blank" rel="noreferrer">Discuss an import</a>
      </section>
      <section className="import-process">
        <div className="import-process-heading"><p className="vertical-eyebrow">The process</p><h2>Know what happens<br />at each stage.</h2></div>
        <div className="import-steps">
          {steps.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}
        </div>
      </section>
      <section className="import-note">
        <h2>Every import needs its own numbers.</h2>
        <p>Shipping costs, taxes, duties, documentation and delivery dates depend on the vehicle and the current requirements. Ask the team for a current, vehicle-specific estimate before making a purchase decision.</p>
        <Link to="/contact" className="vertical-button vertical-button-light">Send an enquiry</Link>
      </section>
    </main>
  );
}
