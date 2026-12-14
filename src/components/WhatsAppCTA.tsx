import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";

export default function WhatsAppCTA() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const isAuto = location.pathname.startsWith("/cars");
  const isFoundation = location.pathname.startsWith("/initiatives");
  const isHome = location.pathname === "/";

  if (isHome) return null;

  const message = isAuto
    ? "Hello GRID MOTORS, I would like help finding or sourcing a vehicle."
    : isFoundation
      ? "Hello Masembe Group, I would like to learn more about Masembe Foundation."
      : "Hello Masembe Real Estate, I would like to discuss a property or development opportunity.";
  const href = `https://wa.me/256750508658?text=${encodeURIComponent(message)}`;
  const label = isAuto ? "Message GRID MOTORS on WhatsApp" : isFoundation ? "Message Masembe Foundation on WhatsApp" : "Message Masembe Real Estate on WhatsApp";

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={reduceMotion ? { duration: 0 } : { delay: 0.35, type: "spring" }}
      className={cn(
        "whatsapp-floating-cta fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform hover:scale-105",
        isAuto ? "bg-auto-accent text-white" : isFoundation ? "bg-[#7D897A] text-white" : "bg-re-accent text-black"
      )}
    >
      <motion.span
        aria-hidden="true"
        animate={reduceMotion ? undefined : { scale: [1, 1.12, 1] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 2.8 }}
        className="absolute inset-0 rounded-full opacity-25"
        style={{ backgroundColor: isAuto ? "#C8281E" : isFoundation ? "#7D897A" : "#F2BE1A" }}
      />
      <MessageCircle size={26} className="relative z-10" />
    </motion.a>
  );
}
