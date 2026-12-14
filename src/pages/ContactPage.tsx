import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { submitInquiry } from "../hooks/useRealtimeDB";
import SEO from "../components/SEO";
import { trackEvent } from "../lib/trackEvent";
import { toast } from "react-hot-toast";

type Department = "auto" | "re" | "foundation";
type PreferredContact = "whatsapp" | "phone" | "email";

export default function ContactPage() {
  const [department, setDepartment] = useState<Department>("auto");
  const [preferredContact, setPreferredContact] = useState<PreferredContact>("whatsapp");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const teamName = department === "auto" ? "GRID MOTORS" : department === "re" ? "Masembe Real Estate" : "Masembe Foundation";
  const whatsappMessage = encodeURIComponent(`Hello ${teamName}, I would like to make an enquiry.`);
  const whatsappUrl = `https://wa.me/256750508658?text=${whatsappMessage}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement | null)?.value;
    if (honeypot) return;
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) return;
    if (!/^[+0-9\s().-]{7,20}$/.test(formData.phone.trim())) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);
    const [firstName, ...lastNameParts] = formData.name.trim().split(/\s+/);
    try {
      await submitInquiry({
        firstName: firstName || "Unknown",
        lastName: lastNameParts.join(" ") || "Unknown",
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
        preferredContact,
        itemType: department === "auto" ? "car" : department === "re" ? "property" : "general",
        itemId: "general-contact",
        itemName: `General enquiry - ${teamName}`,
        createdAt: new Date().toISOString(),
        status: "new",
      });
      void trackEvent("enquiry_submit", { department, preferredContact });
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "There was an error submitting your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <SEO
        siteName="Masembe Group"
        title="Contact Masembe Group | Kampala"
        description="Contact Masembe Real Estate, GRID MOTORS or Masembe Foundation in Kampala. Message the team on WhatsApp, call or send an enquiry."
        canonical="/contact"
      />
      <section className="contact-heading">
        <p className="vertical-eyebrow">Masembe Group · Kampala, Uganda</p>
        <h1>Start with<br />what matters.</h1>
        <p>Tell us what you are considering, what you already know and what you need clarified. Choose the relevant team and the channel that works best for you.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-direct">
          <div className="contact-department-switch" role="group" aria-label="Choose a department">
            <button type="button" aria-pressed={department === "auto"} className={department === "auto" ? "is-active" : ""} onClick={() => setDepartment("auto")}>GRID MOTORS</button>
            <button type="button" aria-pressed={department === "re"} className={department === "re" ? "is-active" : ""} onClick={() => setDepartment("re")}>Real Estate</button>
            <button type="button" aria-pressed={department === "foundation"} className={department === "foundation" ? "is-active" : ""} onClick={() => setDepartment("foundation")}>Foundation</button>
          </div>
          <div className="contact-direct-actions">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => void trackEvent("whatsapp_click", { source: "contact_page", department })}>
              <span>WhatsApp</span><strong>Message {teamName}</strong>
            </a>
            <a href="tel:+256750508658" onClick={() => void trackEvent("call_click", { source: "contact_page", department })}>
              <span>Call</span><strong>+256 750 508 658</strong>
            </a>
            <a href="mailto:naseebmasembe10@gmail.com">
              <span>Email</span><strong>naseebmasembe10@gmail.com</strong>
            </a>
          </div>
          <div className="contact-address">
            <p className="vertical-eyebrow">Visit us</p>
            <h2>Plot 30 Jinja Road,<br />Conrad House</h2>
            <p>Kampala, Uganda</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Plot+30+Jinja+Road+Conrad+House+Kampala+Uganda" target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </div>

        <div className="contact-form-panel">
          <p className="vertical-eyebrow">Send an enquiry</p>
          <h2>Give us the context.</h2>
          {submitSuccess ? (
            <div className="contact-success" role="status">
              <h3>Enquiry received.</h3>
              <p>Thank you. The {teamName} team will follow up using your preferred contact method.</p>
              <button type="button" onClick={() => setSubmitSuccess(false)}>Send another enquiry</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" className="contact-honeypot" />
              <label>Name<input required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></label>
              <div className="contact-form-row">
                <label>Email<input required type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></label>
                <label>Phone<input required type="tel" autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></label>
              </div>
              <fieldset>
                <legend>Preferred contact</legend>
                {(["whatsapp", "phone", "email"] as PreferredContact[]).map((method) => (
                  <label key={method}><input type="radio" name="preferredContact" checked={preferredContact === method} onChange={() => setPreferredContact(method)} />{method}</label>
                ))}
              </fieldset>
              <label>What would you like to discuss?<textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /></label>
              <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</button>
            </form>
          )}
        </div>
      </section>
      <section className="contact-bottom">
        <Link to="/property">Explore real estate</Link>
        <Link to="/cars">Explore GRID MOTORS</Link>
        <Link to="/initiatives/masembe-foundation">Explore Masembe Foundation</Link>
      </section>
    </main>
  );
}
