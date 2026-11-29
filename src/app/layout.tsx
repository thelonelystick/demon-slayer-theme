import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '@/components/SiteProvider';

export const metadata: Metadata = {
  title: 'DemonsLayer — Infinity Castle',
  description: 'Creative developer crafting immersive digital experiences.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteProvider>{children}</SiteProvider></body></html>;
}
