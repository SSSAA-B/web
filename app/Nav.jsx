import Link from 'next/link';
import AmplifyIcon from './AmplifyIcon';

export default function Nav({ on }) {
  return (
    <nav className="nav">
      <Link href="/" className="brand"><AmplifyIcon /> {process.env.APP_NAME}</Link>
      <Link href="/" className={on === 'home' ? 'on' : ''}>postcard</Link>
      <Link href="/how-it-works" className={on === 'how' ? 'on' : ''}>how it works</Link>
    </nav>
  );
}
