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
                SplitVault &amp; Simplified Net Balances
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8B1]">
                Create roommate groups with invite codes, split bills by Equal,
                Exact Amount, or Percentage, and let Raqmify net out who owes
                whom. Settle multiple expenses in one shot with payment proof
                verification and WhatsApp reminders.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#00C896]/15 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                  You are owed (Emerald)
                </span>
                <span className="rounded-full bg-[#C8A24A]/15 px-3 py-1 text-xs font-semibold text-[#E8C97A]">
                  Amount you owe (Gold)
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#C3D5CF]">
                  Easypaisa &amp; JazzCash proofs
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
              across Dashboard, Expenses, and SplitVault. Backed by a 4-digit
              Security PIN and fingerprint unlock.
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
            Personal Expenses &amp; Daily Averages
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
            Log daily spending in seconds, filter by Food, Housing, Groceries,
            or Transportation, and search transactions by name or note.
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
            Instant alerts only when someone splits a bill with you, submits or
            verifies payment proof, adds you to a group, or sends a reminder.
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
                Crisp Light &amp; Obsidian Dark Themes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
                Follows your system theme or lets you pick Off-White Emerald
                Light Mode or Near-Black Dark Mode — complete with a floating
                frosted-glass navbar and a Reduce Transparency toggle.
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
            PDF Statements &amp; 60-Day Smart Retention
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1]">
            Generate clean, itemized PDF expense statements anytime for your
            records, while automatic 60-day archiving keeps active storage fast
            and uncluttered.
          </p>
        </motion.article>
      </div>
    </section>
  );
}
