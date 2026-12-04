import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { trackEvent } from "../lib/trackEvent";
import SEO from "../components/SEO";
import { EstateChapter, MotorsChapter, ClosingStatement } from "../components/home/HomeChapters";

const HomeCMSProbe = lazy(() => import("../components/home/HomeCMSProbe"));

export default function ZeroPage() {
  const dialogRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const [loadCmsProbe, setLoadCmsProbe] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "whatsapp",
  });

  useEffect(() => {
    const track = heroTrackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = track.getBoundingClientRect();
        const travel = Math.max(1, track.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -bounds.top / travel));
        track.style.setProperty("--hero-progress", progress.toFixed(4));
        track.style.setProperty("--hero-image-y", (progress * -7).toFixed(2) + "%");
        track.style.setProperty("--hero-image-scale", (1 + progress * .055).toFixed(4));
        track.style.setProperty("--hero-copy-y", (progress * -1.2).toFixed(3) + "rem");
        track.style.setProperty("--hero-caption-y", (progress * -.4).toFixed(3) + "rem");
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      track.style.removeProperty("--hero-progress");
      track.style.removeProperty("--hero-image-y");
      track.style.removeProperty("--hero-image-scale");
      track.style.removeProperty("--hero-copy-y");
      track.style.removeProperty("--hero-caption-y");
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadCmsProbe(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showInquiry) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const firstInput = dialogRef.current?.querySelector<HTMLElement>("input:not([tabindex='-1'])");
    firstInput?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowInquiry(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])"
        )
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [showInquiry]);

  const openInquiry = () => {
    setSubmitSuccess(false);
    setShowInquiry(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const honeypot = (event.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value;
    if (honeypot) {
      setSubmitSuccess(true);
      return;
    }
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) return;
    if (!/^[+0-9\s().-]{7,20}$/.test(form.phone.trim())) {
      window.alert("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);
    const [firstName, ...lastParts] = form.name.trim().split(/\s+/);
    try {
      const { submitInquiry } = await import("../hooks/useRealtimeDB");
      await submitInquiry({
        firstName: firstName || "Unknown",
        lastName: lastParts.join(" ") || "Unknown",
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        preferredContact: form.preferredContact,
        itemType: "general",
        itemId: "zero-page-inquiry",
        itemName: "Masembe Group website enquiry",
        createdAt: new Date().toISOString(),
        status: "new",
      });
      await trackEvent("enquiry_submit", { preferredContact: form.preferredContact });
      setSubmitSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "", preferredContact: "whatsapp" });
    } catch (error) {
      console.error("Unable to submit enquiry:", error);
      window.alert(error instanceof Error ? error.message : "There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    void trackEvent("whatsapp_click", { source: "home_enquiry_sheet" });
  };
  const openPhone = () => {
    void trackEvent("call_click", { source: "home_enquiry_sheet" });
  };

  return (
    <>
      <SEO
        title="Real Estate and Grid Motors in Kampala"
        description="Masembe Group brings together real estate development and Grid Motors. Explore real estate and the showroom in Kampala, Uganda."
        canonical="/"
      />
      <main className="survey-home">
        <div className="premium-home-track" ref={heroTrackRef}>
        <section className="survey-hero survey-hero-media survey-hero-premium" aria-labelledby="home-title">
          <img
            className="survey-hero-image"
            src="https://raw.githubusercontent.com/nathantendosaas-star/Naseeb/main/public/assets/new_re/IMG-20260408-WA0024.jpg"
            alt="Architectural rendering of a Masembe residential development"
            fetchPriority="high"
            decoding="async"
            width="1080"
            height="1440"
          />
          <div className="survey-hero-shade" aria-hidden="true" />
          <div className="hero-copy">
            <p className="chapter-kicker"><span className="peg peg-estate" /> Masembe Group of Companies · Kampala, Uganda</p>
            <h1 id="home-title">Where you live.<br />How you move.</h1>
            <p className="premium-hero-slogan">Two parts of life.<br />One considered approach.</p>
            <p className="hero-subtitle">Masembe brings together real estate and automotive around a simple belief: important decisions deserve clear information, considered options and a direct conversation.</p>
            <div className="hero-actions">
              <Link className="survey-button premium-door-estate" to="/property" onClick={() => void trackEvent("door_estate_click")}>
                <span className="peg peg-estate" /> Explore developments
              </Link>
              <Link className="survey-button survey-button-outline premium-door-motors" to="/cars" onClick={() => void trackEvent("door_motors_click")}>
                <span className="peg peg-motors" /> Discover Grid Motors
              </Link>
            </div>
            <p className="hero-scroll-note"><span className="peg peg-estate" /> Kampala, Uganda · Property and automotive</p>
          </div>
          <div className="survey-hero-caption">
            <span>Masembe Group</span>
            <span>Real Estate · Grid Motors</span>
          </div>
        </section>
        </div>

        <EstateChapter />
        <MotorsChapter />
        <ClosingStatement onEnquire={openInquiry} />

        {loadCmsProbe && <Suspense fallback={null}><HomeCMSProbe /></Suspense>}

        <button type="button" className="enquiry-peg" aria-label="Open enquiry options" aria-haspopup="dialog" aria-expanded={showInquiry} onClick={openInquiry}>
          <span className="peg peg-estate" />
        </button>

        {showInquiry && (
          <div className="enquiry-backdrop" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowInquiry(false);
          }}>
            <section ref={dialogRef} className="enquiry-sheet" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
              <div className="enquiry-sheet-head">
                <div>
                  <p className="chapter-kicker"><span className="peg peg-estate" /> Masembe Group</p>
                  <h2 id="enquiry-title">Start a conversation.</h2>
                </div>
                <button type="button" className="sheet-close" onClick={() => setShowInquiry(false)} aria-label="Close enquiry options">×</button>
              </div>
              <div className="enquiry-shortcuts">
                <a href="https://wa.me/256750508658?text=Hello%20Masembe%20Group%2C%20I%27d%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer" onClick={openWhatsApp}>Message us on WhatsApp</a>
                <a href="tel:+256750508658" onClick={openPhone}>Call the sales desk</a>
              </div>
              {submitSuccess ? (
                <div className="enquiry-success" role="status">
                  <span className="peg peg-estate" />
                  <h3>Request received.</h3>
                  <p>Our team will be in touch shortly.</p>
                  <button type="button" className="survey-button" onClick={() => setShowInquiry(false)}>Close</button>
                </div>
              ) : (
                <form className="enquiry-form" onSubmit={handleSubmit}>
                  <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" className="honeypot" />
                  <label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} autoComplete="name" /></label>
                  <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} autoComplete="email" /></label>
                  <label>Phone<input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} autoComplete="tel" /></label>
                  <fieldset>
                    <legend>Preferred contact</legend>
                    {["whatsapp", "phone", "email"].map((method) => (
                      <label className="contact-choice" key={method}>
                        <input type="radio" name="preferredContact" value={method} checked={form.preferredContact === method} onChange={() => setForm({ ...form, preferredContact: method })} />
                        {method}
                      </label>
                    ))}
                  </fieldset>
                  <label>What would you like to discuss?<textarea required rows={3} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
                  <button type="submit" className="survey-button" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send an enquiry"}</button>
                </form>
              )}
            </section>
          </div>
        )}
      </main>
    </>
  );
}
