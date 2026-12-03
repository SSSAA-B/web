// AWS Amplify icon (approximation of the console's Amplify mark, drawn as inline SVG).
export default function AmplifyIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none' }}>
      <defs>
        <linearGradient id="amplify-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#BD0816" />
          <stop offset="1" stopColor="#FF5252" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5" fill="url(#amplify-g)" />
      <path d="M12 5.2 18.6 18.4H5.4Z" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M10.1 18.4 14.3 10.2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
