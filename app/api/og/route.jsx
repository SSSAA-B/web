import { ImageResponse } from 'next/og';
import { makePattern, TILE_COLORS, PALETTE } from '../../../lib/tiles';
import WeatherIcon from '../../../lib/weatherIcon';

// Share card for a postcard. Rendered at 2x (2400x1260) so it stays sharp on high-density
// screens; sites scale it down. Says where to get your own, and points to AWS Amplify.
export async function GET(request) {
  const url = new URL(request.url);
  const from = (url.searchParams.get('from') || 'the edge').slice(0, 40);
  const seed = url.searchParams.get('seed') || from;
  const wx = (url.searchParams.get('wx') || '').slice(0, 40);
  const pattern = makePattern(seed);
  const host = request.headers.get('x-forwarded-host') || url.host;
  const t = 136; // tile size

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PALETTE.navy, color: PALETTE.ink, padding: 128, fontFamily: 'sans-serif', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', fontSize: 40, letterSpacing: 6, color: PALETTE.bg, background: PALETTE.yellow, padding: '12px 24px', alignSelf: 'flex-start' }}>YOUR FIRST AMPLIFY APP</div>
          <div style={{ display: 'flex', fontSize: 144, marginTop: 72, lineHeight: 1.02 }}>A postcard from</div>
          <div style={{ display: 'flex', fontSize: from.length > 18 ? 112 : 144, color: PALETTE.yellow, lineHeight: 1.02, maxWidth: 1250 }}>{from}</div>
          {wx && <div style={{ display: 'flex', alignItems: 'center', fontSize: 56, color: '#c9cbe0', marginTop: 28 }}><WeatherIcon text={wx} size={64} color={PALETTE.yellow} strokeWidth={1.75} /><span style={{ marginLeft: 20 }}>{wx}</span></div>}
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
            <div style={{ display: 'flex', fontSize: 52 }}>Get your own postcard at</div>
            <div style={{ display: 'flex', fontSize: 52, color: PALETTE.yellow, marginTop: 8 }}>{host}</div>
            <div style={{ display: 'flex', fontSize: 36, color: '#c9cbe0', marginTop: 32 }}>Made on the server by AWS Amplify · aws.amazon.com/amplify</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 6 * (t + 4), alignSelf: 'flex-end' }}>
          {pattern.map((cell, i) => (
            <div key={i} style={{ width: t, height: t, margin: 2, background: cell ? TILE_COLORS[cell.c] : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {cell ? <div style={{ width: 56, height: 56, borderRadius: cell.g % 2 ? 0 : 28, background: PALETTE.bg }} /> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 2400, height: 1260 },
  );
}
