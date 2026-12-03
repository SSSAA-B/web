'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { refreshPage } from './actions';
import LocalTime from '../LocalTime';

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// This page is ISR. Shows when its HTML was made, counts down to the automatic refresh,
// and revalidates it on demand.
export default function IsrStatus({ builtAt, ttl }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const due = new Date(builtAt).getTime() + ttl * 1000;
    const tick = () => setLeft(Math.max(0, Math.round((due - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [builtAt, ttl]);

  function revalidate() {
    start(async () => {
      await refreshPage();
      router.refresh();
    });
  }

  return (
    <>
      <dl className="kv">
        <dt>HTML built</dt><dd><LocalTime iso={builtAt} /></dd>
        <dt>auto refresh</dt><dd>{left === null ? '…' : left > 0 ? `in ${mmss(left)}` : 'due on the next visit'}</dd>
      </dl>
      <div className="cb-bar" aria-hidden="true"><i style={{ width: `${left === null ? 100 : (left / ttl) * 100}%` }} /></div>
      <button className="btn ghost" style={{ marginTop: 12 }} disabled={pending} onClick={revalidate}>{pending ? 'revalidating…' : '↻ Revalidate now'}</button>
    </>
  );
}
