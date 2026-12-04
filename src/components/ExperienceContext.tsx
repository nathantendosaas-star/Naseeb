import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

type Action = { label: string; to?: string; href?: string };
type ContextCopy = { eyebrow: string; title: string; body: string; signals: { title: string; body: string }[]; primary: Action; secondary?: Action };

function resolveContext(path: string): ContextCopy {
  if (path === "/") return {
    eyebrow: "The Masembe perspective", title: "A considered decision starts with the right frame.",
    body: "A place to live or work, a vehicle to move in—neither is just an item in a catalogue. The decision is shaped by purpose, setting, timing and the quality of the information around it.",
    signals: [
      { title: "Place and purpose", body: "Begin with what the space or vehicle needs to do in your life." },
      { title: "Useful detail", body: "Look beyond the first impression to the information that supports a sound decision." },
      { title: "A clear next step", body: "Move from interest to a direct conversation about fit, availability and process." }
    ],
    primary: { label: "Explore real estate", to: "/property" }, secondary: { label: "Discover Grid Motors", to: "/cars" }
  };
  if (path.startsWith("/property/detail/")) return {
    eyebrow: "Before you decide", title: "Understand the project before the next step.",
    body: "Location, intended use, area and project stage are a starting point—not a substitute for the details that matter to you. Ask the team to confirm current availability and any information you need to evaluate the opportunity.",
    signals: [
      { title: "The setting", body: "Consider access, surrounding uses and how the location fits your plans." },
      { title: "The specifics", body: "Confirm dimensions, features, status and any details not shown here." },
      { title: "The conversation", body: "Bring your questions to the team before making a commitment." }
    ],
    primary: { label: "Discuss this project", to: "/contact" }, secondary: { label: "Return to projects", to: "/property/projects" }
  };
  if (path === "/property/projects") return {
    eyebrow: "The Masembe project collection", title: "Compare each project by what matters to you.",
    body: "Use the collection to find a relevant starting point, then look at location, intended use and project stage. The team can help clarify details that are not captured in a gallery or summary.",
    signals: [
      { title: "Find your category", body: "Start with residential, development, commercial or future concepts." },
      { title: "Read the details", body: "Consider location, area and the status shown for each collection." },
      { title: "Ask what is missing", body: "Confirm current availability and any project-specific information before deciding." }
    ],
    primary: { label: "Discuss a project", to: "/contact" }, secondary: { label: "Return to real estate", to: "/property" }
  };
  if (path.startsWith("/property")) return {
    eyebrow: "A more considered property decision", title: "Every project makes more sense in context.",
    body: "A development should be understood through the site, its intended use, its stage and the needs of the people it is meant to serve. Explore the work, then ask the questions that are specific to your decision.",
    signals: [
      { title: "Location", body: "Understand where the project sits and what surrounds it." },
      { title: "Intended use", body: "Consider how the space is designed to work for the people who use it." },
      { title: "Project stage", body: "Clarify what is complete, in progress or still conceptual." }
    ],
    primary: { label: "Explore the project collection", to: "/property/projects" }, secondary: { label: "Speak with the team", to: "/contact" }
  };
  if (path.startsWith("/cars/inventory/")) return {
    eyebrow: "Before you make the call", title: "Make the next step an informed one.",
    body: "A photograph and specification sheet can start the conversation. Confirm current availability, vehicle details, inspection information and the terms that matter to you directly with the Grid Motors team.",
    signals: [
      { title: "Specification", body: "Check the exact year, model, configuration and included features." },
      { title: "Condition and history", body: "Ask what inspection, service or history information is available." },
      { title: "Ownership", body: "Clarify price, paperwork, handover and any next steps before proceeding." }
    ],
    primary: { label: "Ask about this vehicle", to: "/contact" }, secondary: { label: "Compare the inventory", to: "/cars/inventory" }
  };
  if (path.startsWith("/cars/import")) return {
    eyebrow: "A clearer sourcing journey", title: "An import decision is a sequence, not a single purchase.",
    body: "The vehicle is only one part of the decision. Sourcing, review, shipping, documentation, clearance and delivery each need their own information. Confirm vehicle-specific costs and timing before committing.",
    signals: [
      { title: "Define the brief", body: "Set the make, model, year, specification and budget parameters." },
      { title: "Review the details", body: "Understand what is known, what needs checking and what is included." },
      { title: "Map the process", body: "Discuss logistics, duties, documentation and delivery expectations." }
    ],
    primary: { label: "Discuss a vehicle brief", to: "/contact" }, secondary: { label: "Browse current vehicles", to: "/cars/inventory" }
  };
  if (path.startsWith("/cars/workshop")) return {
    eyebrow: "The workshop approach", title: "The right result begins with a clear brief.",
    body: "A finish or performance change should suit the vehicle, the intended use and the outcome you have in mind. Start by sharing the details; confirm compatibility, scope and expectations before work begins.",
    signals: [
      { title: "The vehicle", body: "Share the make, model, year and current setup." },
      { title: "The outcome", body: "Describe the finish or change you want to achieve." },
      { title: "The fit", body: "Confirm suitability, available options, scope and timing." }
    ],
    primary: { label: "Discuss workshop options", to: "/contact" }, secondary: { label: "Explore Grid Motors", to: "/cars" }
  };
  if (path.startsWith("/cars/inventory")) return {
    eyebrow: "A more considered vehicle search", title: "Choose with the full picture in view.",
    body: "The right vehicle is not always the one with the loudest first impression. Compare the model, specification, price and intended use, then confirm the details that will shape ownership.",
    signals: [
      { title: "Your priorities", body: "Start with how you plan to use the vehicle and what matters most." },
      { title: "The details", body: "Compare specifications and ask for information not shown in the listing." },
      { title: "The next step", body: "Speak directly with the team about availability and the process." }
    ],
    primary: { label: "Explore selected vehicles", to: "/cars/showroom" }, secondary: { label: "Discuss a vehicle", to: "/contact" }
  };
  if (path.startsWith("/cars/showroom")) return {
    eyebrow: "The Grid Motors collection", title: "A showroom is a place to compare thoughtfully.",
    body: "Take time with the design, specification and character of each vehicle. When one fits your brief, move from browsing to a direct conversation about the details and its current status.",
    signals: [
      { title: "Explore", body: "Look across the selection without rushing the decision." },
      { title: "Compare", body: "Consider specification, intended use and the questions you still have." },
      { title: "Enquire", body: "Ask the team to confirm the current vehicle information." }
    ],
    primary: { label: "Browse all inventory", to: "/cars/inventory" }, secondary: { label: "Source a vehicle", to: "/cars/import" }
  };
  if (path.startsWith("/cars")) return {
    eyebrow: "A more considered automotive experience", title: "A vehicle should fit the life you expect it to lead.",
    body: "The right choice brings together the brief, the vehicle itself and a clear understanding of what happens next. Explore the collection or discuss a vehicle you have in mind.",
    signals: [
      { title: "Selection", body: "Start with the kind of vehicle and experience you are looking for." },
      { title: "Information", body: "Review the available specifications and clarify what is not yet known." },
      { title: "Process", body: "Understand the route from enquiry through sourcing and handover." }
    ],
    primary: { label: "Explore inventory", to: "/cars/inventory" }, secondary: { label: "Discuss sourcing", to: "/cars/import" }
  };
  if (path.startsWith("/about")) return {
    eyebrow: "The group behind the work", title: "Different disciplines. A shared way of working.",
    body: "Property and automotive serve different needs, but both call for careful decisions. Masembe brings the two disciplines together around clear information, considered options and direct conversations.",
    signals: [
      { title: "Distinct focus", body: "Each division has its own expertise, offer and customer journey." },
      { title: "Shared standard", body: "We aim to make the important details easier to understand." },
      { title: "Direct contact", body: "The next step begins with a conversation about your requirements." }
    ],
    primary: { label: "Explore the divisions", to: "/property" }, secondary: { label: "Contact the group", to: "/contact" }
  };
  if (path.startsWith("/contact")) return {
    eyebrow: "A good first conversation", title: "Start with what matters to you.",
    body: "You do not need to arrive with every detail decided. Tell us what you are considering, what you already know and what you need clarified. We will direct your enquiry to the relevant team.",
    signals: [
      { title: "Your context", body: "Share the goal, timing and any requirements that shape your decision." },
      { title: "Your questions", body: "Tell us what information would help you move forward with confidence." },
      { title: "Your next step", body: "Choose the channel that works best and let the conversation begin." }
    ],
    primary: { label: "Message Masembe on WhatsApp", href: "https://wa.me/256750508658?text=Hello%20Masembe%20Group%2C%20I%27d%20like%20to%20start%20a%20conversation." }, secondary: { label: "Return to the group", to: "/" }
  };
  return {
    eyebrow: "Masembe Group", title: "A clearer way to take the next step.",
    body: "Explore the work, understand the information available and contact the relevant team when you are ready.",
    signals: [
      { title: "Explore", body: "Find the division and work most relevant to your needs." },
      { title: "Understand", body: "Review the details and clarify what matters to your decision." },
      { title: "Connect", body: "Start a direct conversation with the team." }
    ],
    primary: { label: "Explore the group", to: "/" }, secondary: { label: "Contact us", to: "/contact" }
  };
}

export default function ExperienceContext() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  if (pathname.startsWith("/admin")) return null;
  const content = resolveContext(pathname);
  return (
    <motion.section className="experience-context" aria-labelledby="experience-context-title"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
      <div className="experience-context-inner">
        <div className="experience-context-heading">
          <p className="experience-context-eyebrow"><span />{content.eyebrow}</p>
          <div className="experience-context-copy">
            <h2 id="experience-context-title">{content.title}</h2>
            <p>{content.body}</p>
            <div className="experience-context-actions">
              {content.primary.href
                ? <a className="experience-context-primary" href={content.primary.href} target="_blank" rel="noreferrer">{content.primary.label}<span aria-hidden="true">↗</span></a>
                : <Link className="experience-context-primary" to={content.primary.to || "/"}>{content.primary.label}<span aria-hidden="true">↗</span></Link>}
              {content.secondary && (content.secondary.href
                ? <a className="experience-context-secondary" href={content.secondary.href} target="_blank" rel="noreferrer">{content.secondary.label}</a>
                : <Link className="experience-context-secondary" to={content.secondary.to || "/"}>{content.secondary.label}</Link>)}
            </div>
          </div>
        </div>
        <div className="experience-context-signals">
          {content.signals.map((signal, index) => <article key={signal.title}>
            <span className="experience-context-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{signal.title}</h3><p>{signal.body}</p>
          </article>)}
        </div>
      </div>
    </motion.section>
  );
}
