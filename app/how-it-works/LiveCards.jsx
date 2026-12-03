'use client';
import { Fragment, useEffect, useState } from 'react';
import IsrStatus from './RefreshButton';
import LocalTime from '../LocalTime';

function ago(iso) {
  if (!iso) return '';
  const s = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  return `${Math.round(s / 3600)} h ago`;
}

function Card({ k, title, children, value, color }) {
  return (
    <div className="hw">
      <div className="sw" style={{ background: `var(--${color})` }} />
      <span className="k">{k}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      <div className="v">{value}</div>
    </div>
  );
}

export default function LiveCards({ builtAt, ttl }) {
  const [d, setD] = useState(null);
  const load = () => fetch('/api/live', { cache: 'no-store' }).then((r) => r.json()).then(setD).catch(() => {});
  useEffect(() => { load(); }, []);
  const wait = <span style={{ color: 'var(--mute)' }}>loading…</span>;

  return (
    <div className="hw-grid">
      <Card k="ISR" title="This page is cached" color="yellow" value={<IsrStatus builtAt={builtAt} ttl={ttl} />}>
        A function rendered this page once, and everyone gets that cached copy. It rebuilds every minute, or right away when you revalidate it. That’s why the link opens fast.
      </Card>
      <Card k="SSR" title="Server function, every request" color="orange" value={d ? <>ran <LocalTime iso={d.renderedAt} ms /> in {d.region}<div style={{ marginTop: 10 }}><button className="btn ghost" onClick={load}>↻ Call again</button></div></> : wait}>
          The live values on this page come from <code>/api/live</code>, a function that runs on every request. Call it again to see the time change.
      </Card>
      <Card k="PROXY" title="Code before every request" color="pink" value={d ? (d.proxySaw ? <>proxy ran at <LocalTime iso={d.proxySaw} ms /><br />response header <code>x-hello-from</code></> : 'proxy did not run') : wait}>
        <code>proxy.js</code> runs before the page. It adds a timestamp to the request, and the function reads it back.
      </Card>
      <Card k="ENV VARS" title="Configuration without code" color="blue" value={d ? <>APP_ENV = {d.env ?? '(not set)'}<br />GREETING = {d.greeting ?? '(not set)'}</> : wait}>
        Set them per environment with <code>amplifygen3 var set</code>. Change one, redeploy, and the value here changes.
      </Card>
      <Card k="ENVIRONMENTS" title="Preview and production" color="olive" value={d ? <>this is <b>{d.env ?? 'unknown'}</b> · build {d.buildId} · {ago(d.buildTime)}</> : wait}>
        Every app gets a preview and a production environment. Each pull request also gets its own preview URL.
      </Card>
      <Card k="EDGE" title="Viewer facts from the CDN" color="orange" value={d ? (d.viewerHeaders.length ? <>
          <dl className="kv">{Object.entries(d.viewer).filter(([, v]) => v).map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
          <details className="hdrs"><summary>show all {d.viewerHeaders.length} headers</summary><ul>{d.viewerHeaders.map((h) => <li key={h}>{h}</li>)}</ul></details>
        </> : 'no viewer location headers') : wait}>
        The CDN in front of the function passes along where each visitor is. This is what it knows about you.
      </Card>
    </div>
  );
}
