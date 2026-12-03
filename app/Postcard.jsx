'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Tile from './Tile';
import { TILE_COLORS } from '../lib/tiles';
import LocalTime from './LocalTime';
import SharePanel from './SharePanel';
import WeatherIcon from '../lib/weatherIcon';

const DOCS = 'https://docs.amplify.aws/';

// Lucide "circle-check" (ISC license), inlined as SVG.
function CircleCheck() {
  return (
    <svg className="ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function Label({ children }) {
  return <a className="lbl" href={DOCS} target="_blank" rel="noreferrer">{children}</a>;
}

export default function Postcard({ seed, pattern, greeting, flag, facts, env, shareFrom }) {
  const router = useRouter();
  const card = useRef(null);
  const [pending, start] = useTransition();
  const [sharing, setSharing] = useState(false);
  const isProd = env === 'production';

  function confetti() {
    const el = card.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 44; i++) {
      const p = document.createElement('i');
      p.className = 'conf';
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = TILE_COLORS[i % TILE_COLORS.length];
      p.style.animationDuration = `${1.2 + Math.random()}s`;
      p.style.animationDelay = `${Math.random() * 0.4}s`;
      el.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }
  }

  // Celebrate on the very first visit, and every time a new postcard arrives.
  useEffect(() => {
    if (!localStorage.getItem('amplify-postcard-seen')) localStorage.setItem('amplify-postcard-seen', '1');
    confetti();
  }, [seed]);

  function regenerate() {
    start(() => router.push(`/?seed=${Math.random().toString(36).slice(2, 10)}`, { scroll: false }));
  }

  return (
    <div className="pc-stage">
      <section ref={card} className={`pc-card ${isProd ? '' : 'is-preview'}`}>
        <div className={`pc-stamp ${env ? (isProd ? 'prod' : 'prev') : 'none'}`}>
          {env ? (isProd ? '● LIVE · PRODUCTION' : `◐ ${env.toUpperCase()}`) : '○ APP_ENV not set'}
        </div>
        <span className="eyebrow">Your first Amplify app</span>
        <h1>{greeting} {flag || '👋'}</h1>
        <p className="pc-lead">
          {isProd || !env
            ? 'A server made this postcard for you a moment ago. No one else will get this exact one.'
            : 'You’re looking at a preview. Production hasn’t changed. Merge your branch to ship it.'}
        </p>
        <dl className="pc-facts">
          <dt>you are in</dt><dd>{facts.where}<Label>SSR</Label></dd>
          {facts.weather && <><dt>weather</dt><dd className="wx"><WeatherIcon text={facts.weather} />{facts.weather}<Label>SERVER FETCH</Label></dd></>}
          <dt>served from</dt><dd>{facts.servedFrom}</dd>
          <dt>rendered in</dt><dd>{facts.renderMs} ms · <LocalTime iso={facts.renderedAt} /><Label>SSR</Label></dd>
          <dt>deploy</dt><dd>{facts.deploy}</dd>
          <dt>greeting</dt><dd>{facts.greetingFromVar ? <>from <code>GREETING</code></> : <>default · set <code>GREETING</code></>}<Label>ENV VAR</Label></dd>
        </dl>
        <div className="pc-actions">
          <button className="btn" onClick={regenerate} disabled={pending}>{pending ? 'rendering…' : '↻ New postcard'}</button>
          <button className="btn ghost" onClick={() => setSharing((v) => !v)} aria-expanded={sharing}>{sharing ? 'Hide link' : 'Share link'}</button>
        </div>
        {sharing && (
          <div style={{ marginTop: 16 }}>
            <SharePanel
              path={`/?seed=${encodeURIComponent(seed)}&from=${encodeURIComponent(shareFrom)}${facts.weather ? `&wx=${encodeURIComponent(facts.weather)}` : ''}`}
              title={`A postcard from ${shareFrom}`}
              description={facts.weather ? `${facts.weather} in ${shareFrom}. Made on the server by AWS Amplify.` : 'Made on the server by AWS Amplify for each visitor.'}
              thumb={<div className="sp-mini">{pattern.map((cell, i) => <Tile key={i} cell={cell} />)}</div>}
            />
          </div>
        )}
        <div className="pc-tiles" aria-label="Your unique tile pattern">
          {pattern.map((cell, i) => <Tile key={`${seed}-${i}`} cell={cell} delay={60 * ((i % 6) + Math.floor(i / 6))} />)}
        </div>
      </section>

      <aside className="pc-quests">
        <div className="q done"><span className="n"><CircleCheck /> DONE</span><b>Deploy your app</b><span>1 app · 1 SSR function · no database</span></div>
        <div className="q"><span className="n">QUEST 1</span><b>Make it yours</b><span>Set <code>GREETING</code> to “Howdy” and redeploy. Watch the headline change.</span></div>
        <div className="q"><span className="n">QUEST 2</span><b>Open a pull request</b><span>Change a color in <code>lib/tiles.js</code>. You get a preview URL with its own stamp.</span></div>
        <div className="q"><span className="n">QUEST 3</span><b>Roll back</b><span>Return to the last deploy in one click.</span></div>
        <div className="q lock"><span className="n">LEVEL UP · OPTIONAL</span><b>Turn postcards into a wall</b><span>Add a backend (Postgres + row level security). Then every visitor’s postcard goes up on a shared wall.</span></div>
        <Link className="q link" href="/how-it-works"><span className="n">EXPLORE</span><b>How this page works →</b><span>See each feature at work.</span></Link>
      </aside>
    </div>
  );
}
