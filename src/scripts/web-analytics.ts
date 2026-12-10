// The Cloudflare Web Analytics site token. It is public by design: every visitor's browser sends it.
const SITE_TOKEN = "7e1acb61236f4a4a82135da30abd1cac";
const BEACON_URL = "https://static.cloudflareinsights.com/beacon.min.js";

const LIVE_HOST = new URL(import.meta.env.SITE).hostname;

// The token only works on the live hostname, so anywhere else the beacon would just log errors.
export const startWebAnalytics = () => {
  if (location.hostname !== LIVE_HOST) return;

  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = `${BEACON_URL}?token=${SITE_TOKEN}`;
  document.head.append(beacon);
};
