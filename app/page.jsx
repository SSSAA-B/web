import Nav from './Nav';
import Postcard from './Postcard';
import { getVisitor, getDeploy, ago } from '../lib/runtime';
import { makePattern } from '../lib/tiles';
import { getWeather } from '../lib/weather';

export const dynamic = 'force-dynamic';

function place(v) {
  if (v.city) return v.city;
  if (v.countryName) return v.countryName;
  return null;
}

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const v = await getVisitor();
  const where = sp.from || place(v) || 'the edge';
  const seed = sp.seed || 'og';
  const base = `${v.proto}://${v.host}`;
  // Chat apps can't run JavaScript, so the weather has to be in the HTML and the preview image.
  // A shared link keeps the sharer's weather (in ?wx=); a fresh visit uses the visitor's own.
  const wx = sp.wx ? String(sp.wx).slice(0, 40) : sp.from ? null : (await getWeather(v))?.text;
  return {
    metadataBase: new URL(base),
    title: `Hello from ${where} · your first Amplify app`,
    openGraph: {
      title: `A postcard from ${where}`,
      description: wx ? `${wx} in ${where}. Made on the server by AWS Amplify.` : 'Made on the server by AWS Amplify for each visitor.',
      images: [`/api/og?from=${encodeURIComponent(where)}&seed=${encodeURIComponent(seed)}${wx ? `&wx=${encodeURIComponent(wx)}` : ''}`],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function Home({ searchParams }) {
  const started = performance.now();
  const sp = await searchParams;
  const v = await getVisitor();
  const d = getDeploy();
  const seed = sp.seed || `${place(v) || 'edge'}-${Date.now()}`;
  const pattern = makePattern(seed);
  const where = place(v);
  const weather = await getWeather(v);
  const renderedAt = new Date().toISOString();
  const renderMs = Math.max(1, Math.round(performance.now() - started));

  return (
    <>
      <Nav on="home" />
      <main className="wrap">
        <Postcard
          seed={seed}
          pattern={pattern}
          greeting={where ? `${d.greeting}, ${where}` : `${d.greeting} from the edge`}
          flag={v.flag}
          facts={{
            where: where ? [where, v.region, v.country].filter(Boolean).join(', ') : 'unknown (no viewer headers)',
            servedFrom: [d.awsRegion, v.pop && `edge ${v.pop}`].filter(Boolean).join(' · '),
            renderMs,
            renderedAt,
            deploy: `${d.buildId} · built ${ago(d.buildTime)}`,
            greetingFromVar: d.greetingFromVar,
            weather: weather?.text || null,
          }}
          env={d.env}
          shareFrom={where || 'the edge'}
        />
      </main>
    </>
  );
}
