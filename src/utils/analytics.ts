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

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon(TRACKER_URL, blob);
      return;
    }

    void fetch(TRACKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    });
  } catch {
    // Never disrupt UX if blocked by ad-blocker or offline
  }
}
