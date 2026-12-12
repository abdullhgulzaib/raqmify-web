import { motion } from 'framer-motion';
import {
  BellRing,
  EyeOff,
  FileText,
  Fingerprint,
  Moon,
  Search,
  Split,
  Users,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: 'easeOut' },
  }),
};

export function BentoFeatures() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-12 max-w-2xl">
        <span className="inline-flex items-center rounded-full border border-[#00C896]/25 bg-[#00C896]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00C896]">
          Built for Real Life
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Everything you need to track spend and settle with roommates.
        </h2>
        <p className="mt-3 text-base text-[#9CB3AB]">
          Every card below is live inside Raqmify right now — designed around PKR
          spending, hostel groups, and genuine privacy.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {/* 1. SplitVault Hero Bento (4 cols) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0}
          className="bento-card relative overflow-hidden rounded-3xl p-6 sm:p-8 md:col-span-4"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00C896]/15 text-[#00C896] ring-1 ring-[#00C896]/30">
                <Split className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-white">
                SplitVault, Exact Auto-Total &amp; Partial Settlements
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8B1]">
                Create roommate groups with invite codes and split bills with one
                or more members using Equal, Percentage, or Exact Amount (total
                auto-calculates as you type). Pay full or pay part with 25%,
                50%, and 75% quick chips, track progress bars and payment
                history, and protect shared records with creator-only deletion.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#00C896]/15 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                  You are owed (Emerald)
                </span>
                <span className="rounded-full bg-[#C8A24A]/15 px-3 py-1 text-xs font-semibold text-[#E8C97A]">
                  Amount you owe (Gold)
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#C3D5CF]">
                  Full &amp; Partial Settle
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#C3D5CF]">
                  Creator-Only Rules
                </span>
              </div>
            </div>

            <div className="mx-auto w-[190px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <img
                src="/screenshots/create-split.png"
                alt="Create Split Expense sheet inside Raqmify"
                width="260"
                height="560"
                loading="lazy"
                className="block w-full h-auto"
              />
            </div>
          </div>
        </motion.article>

        {/* 2. Privacy Mode & Biometric Vault (2 cols, tall) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={1}
          className="bento-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 md:col-span-2 md:row-span-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C8A24A]/15 text-[#E5C169] ring-1 ring-[#C8A24A]/30">
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="rounded-full border border-[#C8A24A]/30 bg-[#C8A24A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#E5C169]">
                Privacy Vault
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white">
              Privacy Mode, PIN &amp; Biometrics
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
              One tap masks every rupee figure as <code className="text-[#E5C169]">Rs ••••••</code>{' '}
              across Dashboard, Expenses, and SplitVault. Backed by a
              high-contrast 4-digit PIN capsule and fingerprint authorization
              for unlocks and destructive actions.
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="/screenshots/dashboard-privacy.jpg"
              alt="Raqmify Dashboard in Privacy Mode with masked balances"
              width="300"
              height="650"
              loading="lazy"
              className="block w-full h-auto"
            />
          </div>
        </motion.article>

        {/* 3. Personal Expenses & Instant Search (2 cols) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={2}
          className="bento-card rounded-3xl p-6 md:col-span-2"
        >
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00C896]/15 text-[#00C896] ring-1 ring-[#00C896]/30">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            Personal Expenses &amp; Two-Step Swipe Delete
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
            Log daily spending in seconds, filter by category or search by note,
            and swipe any row right for safe two-step deletion (confirmation
            sheet + PIN/fingerprint + instant Undo).
          </p>
        </motion.article>

        {/* 4. Focused Push Alerts (2 cols) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
          className="bento-card rounded-3xl p-6 md:col-span-2"
        >
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00C896]/15 text-[#00C896] ring-1 ring-[#00C896]/30">
            <BellRing className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            Signal-Only Push Notifications
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
            Instant alerts only for the 8 SplitVault events that matter (new
            splits, partial or full payment proofs, approvals, reminders), plus
            automatic in-app update prompts on new releases.
          </p>
        </motion.article>

        {/* 5. Light & Dark Modes + Glass Nav (3 cols) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={4}
          className="bento-card rounded-3xl p-6 md:col-span-3"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-[#5EEAD4] ring-1 ring-white/10">
                <Moon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Emerald Notch Dock &amp; Dual Themes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
                Navigate smoothly with the animated Emerald Notch Dock — a
                gliding concave cutout, elevated glowing orb, long-press tab
                labels, and Reduce Transparency mode across Off-White Emerald
                Light and Obsidian Dark themes.
              </p>
            </div>
          </div>
        </motion.article>

        {/* 6. PDF Statements & 60-Day Retention (3 cols) */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={5}
          className="bento-card rounded-3xl p-6 md:col-span-3"
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C8A24A]/15 text-[#E5C169] ring-1 ring-[#C8A24A]/30">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00C896]/15 text-[#00C896] ring-1 ring-[#00C896]/30">
              <Fingerprint className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-[#A9BEB7] ring-1 ring-white/10">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            Direct PDF Downloads &amp; 60-Day Retention
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
            Save itemized PDF expense statements directly to your phone
            Downloads folder with a tap-to-open download notification and
            one-tap Share, while 60-day smart archiving keeps storage fast.
          </p>
        </motion.article>
      </div>
    </section>
  );
}
