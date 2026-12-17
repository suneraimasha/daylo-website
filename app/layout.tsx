import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Daylo — Your day, all in one place',
  description: 'Write your diary, plan your tasks, and track your money with Daylo for Android.',
  applicationName: 'Daylo',
  icons: { icon: '/icon.svg' },
  verification: { google: '24I5WcI1plbTaB4jL_u2302FT34O4uu8Z6xCFd6N8ig' },
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
