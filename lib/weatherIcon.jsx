import { Sun, CloudSun, Cloud, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning } from 'lucide';

// Lucide weather icons (lucide.dev, ISC license), picked by the sky description.
const ICONS = {
  clear: Sun,
  'mostly clear': CloudSun,
  'partly cloudy': CloudSun,
  cloudy: Cloud,
  foggy: CloudFog,
  drizzly: CloudDrizzle,
  rainy: CloudRain,
  snowy: CloudSnow,
  stormy: CloudLightning,
};

export function iconFor(text) {
  if (!text) return null;
  const sky = Object.keys(ICONS).sort((a, b) => b.length - a.length).find((k) => text.includes(k));
  return sky ? ICONS[sky] : null;
}

// Draws the icon's SVG from Lucide's icon data. A plain function, so it works in the page
// and in the server-drawn preview image.
export default function WeatherIcon({ text, size = 16, color = 'currentColor', strokeWidth = 2 }) {
  const node = iconFor(text);
  if (!node) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {node.map(([Tag, attrs], i) => <Tag key={i} {...attrs} />)}
    </svg>
  );
}
