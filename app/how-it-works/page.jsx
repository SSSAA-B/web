import Nav from '../Nav';
import LiveCards from './LiveCards';

// ISR: rendered once, served from the cache, and rebuilt every 60 seconds or when revalidated.
// The live values are loaded by LiveCards from /api/live.
export const revalidate = 60;
export const metadata = { title: 'How it works · your first Amplify app' };

export default function HowItWorks() {
  // Runs only when the page is (re)built, not on every visit.
  const builtAt = new Date().toISOString();
  return (
    <>
      <Nav on="how" />
      <main className="wrap">
        <span className="tag">launch control</span>
        <h1>How this page works</h1>
        <p className="sub">Each card shows one Amplify feature at work. The page itself is cached, and the live values come from a server function.</p>
        <LiveCards builtAt={builtAt} ttl={revalidate} />
      </main>
    </>
  );
}
