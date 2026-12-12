import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { APP_SCREENSHOTS } from '../config/release';
import { PhoneFrame } from './PhoneFrame';

export function AppPreviewGallery() {
  const [activeId, setActiveId] = useState(APP_SCREENSHOTS[0].id);
  const active =
    APP_SCREENSHOTS.find((s) => s.id === activeId) ?? APP_SCREENSHOTS[0];

  return (
    <section
      id="preview"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#00C896]/25 bg-[#00C896]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00C896]">
            Real App Preview
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Light Mode, Dark Mode &amp; Privacy Mode — straight from the app.
          </h2>
          <p className="mt-3 text-base text-[#9CB3AB]">
            No mockups or stock illustrations. Tap any screen below to inspect
            actual screenshots from Raqmify on Android.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-[#101917]/90 p-6 sm:p-10 lg:grid-cols-12">
        {/* Screen selector list */}
        <div className="space-y-3 lg:col-span-6">
          {APP_SCREENSHOTS.map((shot) => {
            const isSelected = shot.id === active.id;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveId(shot.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-[#00C896]/50 bg-[#162723] shadow-[0_12px_30px_rgba(0,0,0,0.35)]'
                    : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-semibold text-white">
                    {shot.label}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      shot.accent === 'gold'
                        ? 'bg-[#C8A24A]/15 text-[#E5C169]'
                        : 'bg-[#00C896]/15 text-[#5EEAD4]'
                    }`}
                  >
                    {shot.mode}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9CB3AB]">
                  {shot.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active phone preview */}
        <div className="relative flex flex-col items-center justify-center py-4 lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#00C896]/15 blur-[90px]"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <PhoneFrame
                src={active.src}
                alt={active.alt}
                badge={`${active.label} • ${active.mode}`}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
