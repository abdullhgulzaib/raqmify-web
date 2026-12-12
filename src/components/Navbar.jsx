import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { RELEASE_CONFIG } from '../config/release';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Preview', href: '#preview' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary navigation"
        className="glass-pill mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-6"
      >
        <a href="#top" className="flex items-center gap-2.5 focus:outline-none">
          <img
            src="/raqmify-icon.png"
            alt="Raqmify logo"
            width="36"
            height="36"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-[#00C896]/35 shadow-sm"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Raqmify
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A9BEB7] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={RELEASE_CONFIG.downloadUrl}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00C896] px-4 py-2 text-sm font-semibold text-[#041E17] shadow-[0_0_24px_rgba(0,200,150,0.3)] transition hover:bg-[#19DCA9] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK</span>
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#C6D8D2] hover:bg-white/5 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass-pill mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#D2E2DC] hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
