import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import "../../styles/motors-sourcing.css";

const steps = [
  { number: "01", title: "Define the brief", body: "Share the make, model, year, preferred specification and the priorities that matter. Be clear about what is essential and where you can be flexible.", detail: "Vehicle requirements" },
  { number: "02", title: "Review the vehicle", body: "Before proceeding, confirm the exact vehicle details and ask what condition, inspection, service or history information is available.", detail: "Specification and condition" },
  { number: "03", title: "Understand the numbers", body: "Request a current, vehicle-specific breakdown of the purchase price, shipping, taxes, duties, clearance, documentation and any other applicable charges.", detail: "Costs and documentation" },
  { number: "04", title: "Plan shipping and clearance", body: "Confirm the proposed shipping route, responsibilities, required documents and the steps that apply to the vehicle and its origin.", detail: "Logistics and requirements" },
  { number: "05", title: "Arrange the handover", body: "Agree the next steps and handover arrangements once the vehicle has arrived and the relevant process has been completed.", detail: "Arrival and handover" },
];

const checks = [
  { title: "The vehicle", body: "Exact year, trim, engine, mileage, specification and current availability." },
  { title: "The condition", body: "What inspection, service, ownership or history records can be provided." },
  { title: "The landed cost", body: "A current estimate for the specific vehicle, including applicable taxes, duties and logistics." },
];

export default function ImportPage() {
  return (
    <main className="import-page motors-import-editorial">
      <SEO title="Vehicle Sourcing and Import | GRID MOTORS" description="Understand the vehicle sourcing, review, shipping, clearance and handover journey with GRID MOTORS in Kampala, Uganda." canonical="/cars/import" />
      <section className="import-hero motors-import-hero">
        <p className="vertical-eyebrow vertical-eyebrow-light"><span className="vertical-peg vertical-peg-motors" /> GRID MOTORS · Sourcing and logistics</p>
        <h1>From the brief<br /><span>to the handover.</span></h1>
        <p>A considered import starts before a vehicle is purchased. Understand the vehicle, the information available and the costs and requirements that need to be confirmed along the way.</p>
        <div className="motors-import-actions">
          <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20GRID%20MOTORS%2C%20I%27d%20like%20to%20discuss%20sourcing%20and%20importing%20a%20vehicle." target="_blank" rel="noreferrer">Discuss an import</a>
          <Link to="/cars/inventory" className="vertical-text-link vertical-text-link-light">Browse available vehicles</Link>
        </div>
      </section>

      <section className="motors-import-journey">
        <div className="motors-import-journey-heading">
          <p className="vertical-eyebrow">The sourcing journey</p>
          <h2>Five stages.<br />Clearer decisions.</h2>
          <p>The sequence and requirements can vary by vehicle, country of origin and current import rules. Confirm the details for the specific vehicle before committing.</p>
        </div>
        <div className="motors-import-timeline">
          {steps.map((step) => (
            <article className="motors-import-step" key={step.number}>
              <span className="motors-import-step-number">{step.number}</span>
              <div><p className="motors-import-step-detail">{step.detail}</p><h3>{step.title}</h3><p>{step.body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="motors-import-checks">
        <div><p className="vertical-eyebrow vertical-eyebrow-light">Before you commit</p><h2>Three things to make clear.</h2></div>
        <div className="motors-import-check-grid">
          {checks.map((check, index) => (
            <article key={check.title}><span>0{index + 1}</span><h3>{check.title}</h3><p>{check.body}</p></article>
          ))}
        </div>
        <p className="motors-import-disclaimer">Shipping costs, taxes, duties, clearance requirements and delivery timing can change and depend on the vehicle and applicable rules. Any estimate should be current, vehicle-specific and confirmed before purchase.</p>
      </section>

      <section className="import-note motors-import-closing">
        <p className="vertical-eyebrow">Have a vehicle in mind?</p>
        <h2>Start with the details that matter to you.</h2>
        <p>Share your requirements with the GRID MOTORS team and clarify the next step for your vehicle.</p>
        <div className="motors-import-actions">
          <a className="vertical-button vertical-button-red" href="https://wa.me/256750508658?text=Hello%20GRID%20MOTORS%2C%20I%27d%20like%20to%20discuss%20a%20vehicle%20import." target="_blank" rel="noreferrer">Start on WhatsApp</a>
          <Link to="/cars" className="vertical-text-link vertical-text-link-light">Back to GRID MOTORS</Link>
        </div>
      </section>
    </main>
  );
}
