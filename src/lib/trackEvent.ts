/** Best-effort interaction analytics; Firebase is loaded only after an interaction. */
export async function trackEvent(eventName: string, details: Record<string, unknown> = {}) {
  try {
    const [database, firebase] = await Promise.all([
      import("firebase/database"),
      import("./firebase"),
    ]);
    const today = new Date().toISOString().slice(0, 10);
    const eventRef = database.push(database.ref(firebase.rtdb, "analytics/visits/" + today));
    await database.set(eventRef, {
      path: window.location.pathname,
      timestamp: database.serverTimestamp(),
      userAgent: navigator.userAgent,
      referrer: document.referrer || "direct",
      event: eventName,
      details,
    });
  } catch (error) {
    console.warn("Interaction tracking unavailable:", error);
  }
}
