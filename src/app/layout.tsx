import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Codex Portfolio',
    template: '%s | Codex Portfolio',
  },
  description: 'Minimal portfolio with blog built on Next.js, Tailwind CSS, and MDX.',
};

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: 'https://www.linkedin.com', label: 'LinkedIn', external: true },
];

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10">
          <header className="flex items-center justify-between">
            <Link href="/" className="text-lg font-bold text-slate-50">
              Codex Portfolio
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-slate-300">
              {navLinks.map(({ href, label, external }) => (
                <Link
                  key={href}
                  href={href}
                  className="transition-colors hover:text-teal-300"
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer noopener' : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="flex flex-1 flex-col py-16">{children}</main>
          <footer className="border-t border-slate-800 pt-6 text-xs text-slate-500">
            <p>
              Built with Next.js, Tailwind CSS, and MDX. © {new Date().getFullYear()} Codex Portfolio.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
