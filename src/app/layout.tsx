import type { Metadata } from 'next';
import './globals.css';
import { ProgressProvider } from '@/hooks/useProgress';
import { Navbar } from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'StackLens — Visual 3–4 YoE Engineering Mastery (MERN, Laravel+Vue, System Design, DevOps)',
  description:
    'Interactive visual simulators, production gotchas, and architectural mental models for mid-to-senior MERN, Laravel + Vue.js, System Design, and DevOps engineers.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-sky-500/30 selection:text-sky-100">
        <ProgressProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-900 bg-slate-950/90 py-8 text-center text-xs text-slate-500">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              StackLens • Built for 3–4 YoE MERN, Laravel + Vue.js, System Design &amp; DevOps Mastery
            </div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
