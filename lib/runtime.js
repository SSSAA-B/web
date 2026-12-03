import { headers } from 'next/headers';

const decode = (v) => {
  if (!v) return null;
  try { return decodeURIComponent(v); } catch { return v; }
};

export function flag(cc) {
  if (!cc || cc.length !== 2) return '';
  return String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

// Facts about the visitor, read from request headers during SSR.
// CloudFront adds the viewer-* headers when they are forwarded to the origin; each one is optional.
export async function getVisitor() {
  const h = await headers();
  const country = h.get('cloudfront-viewer-country');
  const seen = [...h.keys()].filter((k) => /^(cloudfront-|x-amz-|x-forwarded-|x-proxy-)/.test(k)).sort();
  return {
    city: decode(h.get('cloudfront-viewer-city')),
    region: decode(h.get('cloudfront-viewer-country-region-name')),
    country,
    countryName: decode(h.get('cloudfront-viewer-country-name')),
    flag: flag(country),
    pop: h.get('x-amz-cf-pop'),
    timeZone: h.get('cloudfront-viewer-time-zone'),
    lat: h.get('cloudfront-viewer-latitude'),
    lon: h.get('cloudfront-viewer-longitude'),
    host: h.get('x-forwarded-host') || h.get('host'),
    proto: h.get('x-forwarded-proto') || 'https',
    proxySaw: h.get('x-proxy-saw'),
    headerNames: seen,
  };
}

// Facts about the deployment.
export function getDeploy() {
  return {
    awsRegion: process.env.AWS_REGION || 'local',
    env: process.env.APP_ENV || null,
    greeting: process.env.GREETING || 'Howdy',
    greetingFromVar: Boolean(process.env.GREETING),
    buildTime: process.env.BUILD_TIME,
    buildId: process.env.BUILD_SHORT_ID,
  };
}

export function ago(iso) {
  if (!iso) return '';
  const s = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} d ago`;
}
