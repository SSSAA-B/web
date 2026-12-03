import './globals.css';

export const metadata = {
  title: 'Hello from the edge · your first Amplify app',
  description: 'A postcard that a server makes for each visitor.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer>Built with AWS Amplify · Next.js SSR · no database · costs about $0 a month at low traffic</footer>
      </body>
    </html>
  );
}
