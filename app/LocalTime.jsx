'use client';
import { useEffect, useState } from 'react';

// Shows a timestamp in the visitor's own locale and time zone (Intl.DateTimeFormat).
// The server doesn't know the visitor's zone, so the time is formatted after hydration.
export default function LocalTime({ iso, ms = false }) {
  const [text, setText] = useState(null);
  useEffect(() => {
    if (!iso) return;
    const opts = { hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short' };
    if (ms) opts.fractionalSecondDigits = 3;
    setText(new Intl.DateTimeFormat(undefined, opts).format(new Date(iso)));
  }, [iso, ms]);
  return <time dateTime={iso} title={iso} suppressHydrationWarning>{text ?? '…'}</time>;
}
