import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cut & Go — Haircut Appointments',
  description: 'Book your next haircut in seconds.',
  manifest: '/manifest.webmanifest',
  themeColor: '#0ea5e9',
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    viewportFit: 'cover',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
          <div className="container-px mx-auto flex h-14 items-center justify-between">
            <Link href="/" className="font-semibold">Cut & Go</Link>
            <nav className="flex items-center gap-3 text-sm">
              <Link href="/book" className="btn btn-primary h-9">Book now</Link>
              <Link href="/bookings" className="btn btn-secondary h-9">My bookings</Link>
            </nav>
          </div>
        </header>
        <main className="container-px mx-auto py-6">
          {children}
        </main>
        <footer className="container-px mx-auto py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Cut & Go
        </footer>
        <script dangerouslySetInnerHTML={{__html:`(function(){if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}})();`}} />
      </body>
    </html>
  );
}
