import { push, ref, serverTimestamp, set } from "firebase/database";
import { rtdb } from "./firebase";

/** Best-effort interaction analytics; failures must never block the user's action. */
export async function trackEvent(eventName: string, details: Record<string, unknown> = {}) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const eventRef = push(ref(rtdb, "analytics/visits/" + today));
    await set(eventRef, {
      path: window.location.pathname,
      timestamp: serverTimestamp(),
      userAgent: navigator.userAgent,
      referrer: document.referrer || "direct",
      event: eventName,
      details,
    });
  } catch (error) {
    console.warn("Interaction tracking unavailable:", error);
  }
}
