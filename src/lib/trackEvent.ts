import { push, ref, serverTimestamp, set } from "firebase/database";
import { rtdb } from "./firebase";

/** Best-effort interaction analytics; failures must never block the user's action. */
export async function trackEvent(eventName: string, details: Record<string, unknown> = {}) {
  try {
    const eventRef = push(ref(rtdb, "analytics/events"));
    await set(eventRef, {
      event: eventName,
      path: window.location.pathname,
      timestamp: serverTimestamp(),
      details,
    });
  } catch (error) {
    console.warn("Interaction tracking unavailable:", error);
  }
}
