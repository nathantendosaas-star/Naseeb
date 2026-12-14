import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { properties as staticProperties } from "../../data/properties";
import type { Property } from "../../data/properties";
import { useFirestoreDoc } from "../../hooks/useFirestore";
import { submitInquiry } from "../../hooks/useRealtimeDB";
import SEO from "../../components/SEO";
import MediaGallery from "../../components/MediaGallery";
import { toast } from "react-hot-toast";
import { trackEvent } from "../../lib/trackEvent";

type PreferredContact = "whatsapp" | "phone" | "email";

function PropertyDetailContent({ property }: { property: Property }) {
  const [preferredContact, setPreferredContact] = useState<PreferredContact>("whatsapp");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const whatsappMessage = encodeURIComponent(`Hello Masembe Real Estate, I would like to enquire about ${property.name}.`);
  const gallery = property.gallery?.length ? property.gallery : [property.image];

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
        itemType: "property",
        itemId: property.id,
        itemName: property.name,
        createdAt: new Date().toISOString(),
        status: "new",
      });
      void trackEvent("enquiry_submit", { itemType: "property", itemId: property.id, preferredContact });
      setSubmitSuccess(true);
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "There was an error submitting your enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="property-detail-page">
      <SEO title={`${property.name} | Masembe Real Estate`} description={`Explore ${property.name} in ${property.location} with Masembe Real Estate.`} canonical={`/property/detail/${property.id}`} ogImage={property.image} />
      <section className="property-detail-heading">
        <Link to="/property/projects" className="detail-back-link">Back to projects</Link>
        <p className="vertical-eyebrow"><span className="vertical-peg vertical-peg-estate" /> Masembe Real Estate · {property.type}</p>
        <div className="property-detail-title-row"><h1>{property.name}</h1><p>{property.location}</p></div>
      </section>
      <section className="property-detail-content">
        <div className="property-detail-gallery"><MediaGallery images={gallery} alt={property.name} /></div>
        <aside className="property-detail-specs">
          <p className="vertical-eyebrow">Details to review</p>
          <dl>
            <div><dt>Category</dt><dd>{property.type}</dd></div>\n            <div><dt>Price indication</dt><dd>{property.price}</dd></div>
            <div><dt>Location</dt><dd>{property.location}</dd></div>
            <div><dt>Area</dt><dd>{property.area}</dd></div>
            <div><dt>Status</dt><dd>{property.completionDate}</dd></div>
            {property.bedrooms > 0 && <div><dt>Bedrooms</dt><dd>{property.bedrooms}</dd></div>}
          </dl>
          <a className="vertical-button vertical-button-dark" href={`https://wa.me/256750508658?text=${whatsappMessage}`} target="_blank" rel="noreferrer" onClick={() => void trackEvent("whatsapp_click", { source: "property_detail", itemId: property.id })}>Ask about this project</a>
          <p className="property-detail-disclaimer">Use the information shown as a starting point. Confirm current availability, specifications and any decision-critical details with the Masembe Real Estate team.</p>
        </aside>
      </section>
      <section className="property-detail-enquiry">
        <div><p className="vertical-eyebrow">Direct enquiry</p><h2>What would help you decide?</h2><p>Send a message about this project and the team will follow up.</p></div>
        <div className="car-detail-form-panel">
          {submitSuccess ? <div className="contact-success" role="status"><h3>Enquiry received.</h3><p>The Masembe Real Estate team will be in touch.</p><button type="button" onClick={() => setSubmitSuccess(false)}>Send another enquiry</button></div> : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input className="contact-honeypot" type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
              <label>Full name<input name="fullName" required autoComplete="name" /></label>
              <div className="contact-form-row"><label>Email<input type="email" name="email" required autoComplete="email" /></label><label>Phone<input type="tel" name="phone" required autoComplete="tel" /></label></div>
              <fieldset><legend>Preferred contact</legend>{(["whatsapp", "phone", "email"] as PreferredContact[]).map((method) => <label key={method}><input type="radio" name="preferredContact" checked={preferredContact === method} onChange={() => setPreferredContact(method)} />{method}</label>)}</fieldset>
              <label>Message<textarea name="message" rows={4} required defaultValue={`I would like more information about ${property.name}.`} /></label>
              <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { data: firestoreProperty, isLoading } = useFirestoreDoc<Property>("properties", id || "");
  const property = firestoreProperty || staticProperties.find((item) => item.id === id);
  if (!property && isLoading) return <main className="property-detail-loading">Loading project details…</main>;
  if (!property) return <main className="property-detail-loading"><h1>Project not found</h1><Link to="/property/projects">Back to projects</Link></main>;
  return <PropertyDetailContent property={property} />;
}
