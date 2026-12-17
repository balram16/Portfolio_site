import type { Metadata } from 'next';
import './globals.css';
import StyledComponentsRegistry from '../lib/registry';
import VisitorTracker from '../components/VisitorTracker';

export const metadata: Metadata = {
  title: 'Balram Panigrahi // Software Engineer & Full Stack Developer',
  description:
    'Portfolio of Balram Panigrahi — Software Engineer building scalable full-stack platforms, Spring Boot & Node.js backends, Zero-Trust IAM systems (SecureIAM), and Web3 applications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="dark-theme">
        <StyledComponentsRegistry>
          <VisitorTracker />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
