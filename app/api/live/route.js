import { getVisitor, getDeploy } from '../../../lib/runtime';

export const dynamic = 'force-dynamic';

// The live half of /how-it-works. The page itself is static (SSG) and loads instantly;
// this function runs on each request and returns the values that must be fresh.
export async function GET() {
  const v = await getVisitor();
  const d = getDeploy();
  return Response.json(
    {
      renderedAt: new Date().toISOString(),
      region: d.awsRegion,
      proxySaw: v.proxySaw,
      env: d.env,
      greeting: d.greetingFromVar ? d.greeting : null,
      buildId: d.buildId,
      buildTime: d.buildTime,
      place: [v.city, v.countryName].filter(Boolean).join(', ') || null,
      // A few viewer facts, shown back to the same visitor. The IP address and postal code are left out.
      viewer: {
        city: v.city,
        region: v.region,
        country: v.countryName && v.country ? `${v.countryName} (${v.country})` : v.countryName,
        'time zone': v.timeZone,
        'lat, long': v.lat && v.lon ? `${Number(v.lat).toFixed(1)}, ${Number(v.lon).toFixed(1)} (approx.)` : null,
      },
      viewerHeaders: v.headerNames.filter((n) => n.startsWith('cloudfront-viewer')),
    },
    { headers: { 'cache-control': 'no-store' } },
  );
}
