import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  EyeOff,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { AppPreviewGallery } from './components/AppPreviewGallery';
import { BentoFeatures } from './components/BentoFeatures';
import { Navbar } from './components/Navbar';
import { PhoneFrame } from './components/PhoneFrame';
import { FAQ_ITEMS, RELEASE_CONFIG } from './config/release';

const STEPS = [
  {
    num: '01',
    title: 'Download & Install on Android',
    body: 'Tap Download APK, allow installation from your browser once, and open Raqmify — signed with our verified developer key.',
  },
  {
    num: '02',
    title: 'Log Daily Spend & Export PDFs',
    body: 'Add expenses in PKR by category, swipe right for two-step PIN-protected deletion with Undo, toggle Privacy Mode, or save statements straight to Downloads.',
  },
  {
    num: '03',
    title: 'Create or Join a SplitVault Group',
    body: 'Share an 8-character invite code and split bills with one or more roommates using Equal, Percentage, or Exact Amount with automatic total calculation.',
  },
  {
    num: '04',
    title: 'Settle Full or Partial Balances',
    body: 'Pay your simplified net balance in full or in parts (25%/50%/75% quick chips), upload payment proof, and track progress bars with instant verification alerts.',
  },
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#0B1110] text-[#F1F6F4]">
        <Navbar />

        <main>
          {/* HERO */}
          <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
            {/* Subtle ambient emerald + gold radial backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#00C896]/12 blur-[140px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-40 h-[320px] w-[320px] rounded-full bg-[#C8A24A]/10 blur-[120px]"
            />

            <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12">
              {/* Left column */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="lg:col-span-6"
              >
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#C5D8D1]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#00C896]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Android App
                  </span>
                  <span className="text-white/25">•</span>
                  <span>{RELEASE_CONFIG.version}</span>
                  <span className="text-white/25">•</span>
                  <span>Free Download</span>
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                  Your Money.{' '}
                  <span className="bg-gradient-to-r from-[#00C896] via-[#5EEAD4] to-[#E5C169] bg-clip-text text-transparent">
                    Your Control.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3B8B1] sm:text-lg">
                  Track daily personal expenses in PKR, split hostel and
                  roommate bills with auto-calculated exact totals, settle in
                  full or in parts with proof verification, download PDF
                  statements straight to your phone, and mask balances in one
                  tap.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={RELEASE_CONFIG.downloadUrl}
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-[#00C896] px-6 py-3.5 text-base font-bold text-[#041E17] shadow-[0_14px_38px_rgba(0,200,150,0.32)] transition hover:bg-[#1BE0AF] active:scale-[0.98]"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download for Android</span>
                  </a>

                  <a
                    href="#preview"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span>Explore App Screens</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-4 text-xs text-[#80978F]">
                  {RELEASE_CONFIG.apkSize} signed APK ({RELEASE_CONFIG.packageName}) •{' '}
                  {RELEASE_CONFIG.minAndroid} • Android will ask to allow browser installs once.
                </p>

                <div className="mt-8 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-sm font-bold text-white">Notch Dock</div>
                    <div className="text-xs text-[#89A199]">Light &amp; Dark themes</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#E5C169]">Privacy Eye</div>
                    <div className="text-xs text-[#89A199]">PIN &amp; Rs masking</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#00C896]">SplitVault</div>
                    <div className="text-xs text-[#89A199]">Full &amp; partial settle</div>
                  </div>
                </div>
              </motion.div>

              {/* Right column: Real layered Android screenshots */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                className="relative flex items-center justify-center lg:col-span-6"
              >
                {/* Secondary Dark Mode phone peek */}
                <div className="hidden sm:block -mr-20 translate-y-8 -rotate-6 opacity-85 transition duration-500 hover:opacity-100">
                  <PhoneFrame
                    src="/screenshots/expenses-dark.jpg"
                    alt="Raqmify Personal Expenses in Dark Mode"
                    className="w-[235px] sm:w-[245px]"
                  />
                </div>

                {/* Primary Hero LCP phone */}
                <div className="relative z-10">
                  <PhoneFrame
                    src="/screenshots/splitvault-balances.png"
                    alt="Raqmify SplitVault Balances screen showing net roommate balances"
                    highPriority
                  />

                  {/* Subtle liquid-glass floating callout */}
                  <div className="glass-pill absolute -left-6 bottom-12 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl sm:flex">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C8A24A]/20 text-[#E5C169]">
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Privacy Mode</div>
                      <div className="text-[11px] text-[#A2B7B0]">Mask balances in 1 tap</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ABOUT STRIP */}
          <section
            id="about"
            className="border-y border-white/8 bg-[#0E1614]/80 py-14"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#00C896]/12 text-[#00C896] ring-1 ring-[#00C896]/25">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Personal + Shared in One Place
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#98AFA7]">
                    When a shared expense is split or settled, your personal
                    share stays neatly synced in your expense history.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C8A24A]/12 text-[#E5C169] ring-1 ring-[#C8A24A]/25">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Built for Shared Spaces
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#98AFA7]">
                    Designed for university hostels and shared apartments —
                    balances default to masked on launch with PIN and biometric
                    protection.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/6 text-[#5EEAD4] ring-1 ring-white/10">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Fast on Slow Networks
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#98AFA7]">
                    Local cache opens your dashboard right away on slow campus
                    Wi-Fi while syncing fresh data smoothly in the background.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BENTO FEATURES */}
          <BentoFeatures />

          {/* HOW IT WORKS */}
          <section
            id="how-it-works"
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
          >
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#C8A24A]/30 bg-[#C8A24A]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E5C169]">
                How It Works
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From download to settled balances in four simple steps.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="bento-card rounded-3xl p-6"
                >
                  <span className="inline-flex rounded-xl bg-[#00C896]/12 px-3 py-1 text-xs font-bold tracking-wider text-[#00C896]">
                    STEP {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CB3AB]">
                    {step.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* REAL APP PREVIEW GALLERY */}
          <AppPreviewGallery />

          {/* FAQ (Native accessible <details> accordion) */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="faq-accordion mx-auto max-w-3xl px-4 py-20 sm:px-6"
          >
            <div className="mb-10 text-center">
              <span className="inline-flex items-center rounded-full border border-[#00C896]/25 bg-[#00C896]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00C896]">
                FAQ
              </span>
              <h2
                id="faq-heading"
                className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Common questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <div className="px-6 pb-5 pl-12 text-sm leading-relaxed text-[#A3B8B1]">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* FINAL DOWNLOAD CTA */}
          <section className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#00C896]/30 bg-gradient-to-br from-[#013226] via-[#0F241F] to-[#111917] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00C896]/20 blur-[90px]"
              />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Ready for Android • {RELEASE_CONFIG.version}
                  </div>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Take control of your personal &amp; shared money today.
                  </h2>
                  <p className="mt-3 text-base text-[#BDD2CB]">
                    Free direct Android APK hosted via GitHub Releases. No ads,
                    no clutter — just clean tracking and transparent roommate
                    splits.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={RELEASE_CONFIG.downloadUrl}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#00C896] px-7 py-4 text-base font-bold text-[#041E17] shadow-[0_14px_38px_rgba(0,200,150,0.35)] transition hover:bg-[#1BE0AF] active:scale-[0.98]"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download APK ({RELEASE_CONFIG.apkSize})</span>
                  </a>
                  <a
                    href={RELEASE_CONFIG.releasesPageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>View GitHub Releases</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-white/8 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-[#869E96] sm:flex-row sm:px-6">
            <div className="flex items-center gap-2.5">
              <img
                src="/raqmify-icon.png"
                alt="Raqmify logo"
                width="28"
                height="28"
                className="h-7 w-7 rounded-full object-cover ring-1 ring-[#00C896]/25"
              />
              <span className="font-semibold text-white">Raqmify</span>
              <span className="text-white/25">•</span>
              <span>Your Money. Your Control.</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={RELEASE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                GitHub
              </a>
              <a
                href={RELEASE_CONFIG.releasesPageUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                Releases
              </a>
              <span>{RELEASE_CONFIG.packageName}</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
