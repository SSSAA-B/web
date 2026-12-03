'use client';
import { useEffect, useState } from 'react';

// Share a link: a preview of how it looks when pasted into chat or social apps,
// a big Copy button, and links to post it. The preview image itself (Open Graph)
// is fetched by those apps automatically; people only ever handle the link.
export default function SharePanel({ path, title, description, thumb }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setUrl(location.origin + path);
    setCanShare(Boolean(navigator.share) && matchMedia('(pointer: coarse)').matches);
  }, [path]);

  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  }

  const host = url ? new URL(url).host : '';
  const text = encodeURIComponent(title);
  const u = encodeURIComponent(url);

  return (
    <div className="sp">
      <div className="sp-preview" aria-label="How your link looks when shared">
        <div className="sp-thumb">{thumb}</div>
        <div className="sp-meta">
          <span className="sp-host">{host}</span>
          <b className="sp-title">{title}</b>
          <span className="sp-desc">{description}</span>
        </div>
      </div>
      <div className="sp-row">
        <input className="sp-url" readOnly value={url} aria-label="Link" onFocus={(e) => e.target.select()} />
        <button className="btn" onClick={copy}>{copied ? 'Copied ✓' : 'Copy link'}</button>
      </div>
      <div className="sp-links">
        {canShare && <button className="chip" onClick={() => navigator.share({ title, url }).catch(() => {})}>Share…</button>}
        <a className="chip" href={`https://x.com/intent/post?text=${text}&url=${u}`} target="_blank" rel="noreferrer">Post on X</a>
        <a className="chip" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="chip" href={`https://bsky.app/intent/compose?text=${text}%20${u}`} target="_blank" rel="noreferrer">Bluesky</a>
      </div>
    </div>
  );
}
