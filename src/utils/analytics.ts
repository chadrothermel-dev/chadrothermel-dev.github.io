const TRACKER_URL = (import.meta.env.VITE_TRACKER_URL as string | undefined)?.trim() || '';

export function trackEvent(eventType: string, path = '/'): void {
  if (!TRACKER_URL) return;

  try {
    const params = new URLSearchParams(window.location.search);
    const payload = JSON.stringify({
      event_type: eventType,
      path,
      referrer: document.referrer || '',
      utm_source: params.get('utm_source') || '',
      screen: `${window.screen.width}x${window.screen.height}`,
    });

    // Use a simple CORS request (text/plain + credentials: 'omit') so browsers
    // never block on a credentialed sendBeacon preflight.
    void fetch(TRACKER_URL, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Never disrupt UX if blocked by ad-blocker or offline
    });
  } catch {
    // Never disrupt UX if blocked by ad-blocker or offline
  }
}
