// Current weather for the visitor's area, fetched on the server.
// The coordinates come from the CDN's viewer headers, so the browser never has to ask for
// location permission. They are rounded to 1 decimal (about 11 km) so visitors in the same
// area share one cached answer. If the call is slow or fails, the postcard just skips the line.
//
// Data: Open-Meteo (open-meteo.com). Its free API is for non-commercial use; a shipped sample
// needs their commercial plan or another provider.

const CODES = [
  [[0], 'clear'], [[1], 'mostly clear'], [[2], 'partly cloudy'], [[3], 'cloudy'],
  [[45, 48], 'foggy'], [[51, 53, 55, 56, 57], 'drizzly'], [[61, 63, 65, 66, 67, 80, 81, 82], 'rainy'],
  [[71, 73, 75, 77, 85, 86], 'snowy'], [[95, 96, 99], 'stormy'],
];
const describe = (code) => (CODES.find(([list]) => list.includes(code)) || [null, null])[1];
const FAHRENHEIT = new Set(['US', 'LR', 'MM', 'BS', 'BZ', 'KY', 'PW']);

export async function getWeather(v) {
  if (!v.lat || !v.lon) return null;
  const lat = Number(v.lat).toFixed(1);
  const lon = Number(v.lon).toFixed(1);
  const f = FAHRENHEIT.has(v.country);
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code${f ? '&temperature_unit=fahrenheit' : ''}`;
  try {
    const res = await fetch(url, { next: { revalidate: 600 }, signal: AbortSignal.timeout(1500) });
    if (!res.ok) return null;
    const { current } = await res.json();
    const sky = describe(current.weather_code);
    const temp = `${Math.round(current.temperature_2m)}°${f ? 'F' : 'C'}`;
    return { temp, sky, text: sky ? `${temp} and ${sky}` : temp };
  } catch {
    return null;
  }
}
