export const RELEASE_CONFIG = {
  appName: 'Raqmify',
  tagline: 'Your Money. Your Control.',
  version: 'v1.2.2',
  packageName: 'app.raqmify.finance',
  apkSize: '66.6 MB',
  minAndroid: 'Android 7.0+',
  // Permanent 1-click download link once you upload Raqmify.apk to your GitHub Release
  downloadUrl: 'https://github.com/abdullhgulzaib/Raqmify/releases/latest/download/Raqmify.apk',
  releasesPageUrl: 'https://github.com/abdullhgulzaib/Raqmify/releases',
  githubUrl: 'https://github.com/abdullhgulzaib/Raqmify',
};

export const APP_SCREENSHOTS = [
  {
    id: 'splitvault',
    label: 'SplitVault Balances',
    mode: 'Light Mode',
    accent: 'emerald',
    src: '/screenshots/splitvault-balances.png',
    alt: 'Raqmify SplitVault Balances screen showing active groups, amount owed, amount receivable, and simplified net balances',
    headline: 'Simplified Net Balances at a Glance',
    description:
      'See active groups, total shared spend, what you owe in warm gold, and what you are owed in emerald. Pay full or pay part with 25%, 50%, or 75% quick chips, track progress bars and payment history, or send a WhatsApp reminder.',
  },
  {
    id: 'dashboard-privacy',
    label: 'Dashboard (Privacy)',
    mode: 'Privacy Mode',
    accent: 'gold',
    src: '/screenshots/dashboard-privacy.jpg',
    alt: 'Raqmify Dashboard with Privacy Mode enabled, masking all PKR balances as dots',
    headline: 'One-Tap Privacy Mode Across Every Screen',
    description:
      'Checking your finances in public or around roommates? Tap the privacy eye to mask every balance and transaction amount instantly.',
  },
  {
    id: 'expenses-dark',
    label: 'Personal Expenses',
    mode: 'Dark Mode',
    accent: 'emerald',
    src: '/screenshots/expenses-dark.jpg',
    alt: 'Raqmify Personal Expenses list in dark mode with search, category filter chips, and floating glass navigation bar',
    headline: 'Fast Personal Tracking in Dark Mode',
    description:
      'Search expenses by name or note, filter by Food, Housing, Transportation, or Groceries, swipe right for two-step PIN-protected deletion with Undo, and download itemized PDF statements straight from the header.',
  },
  {
    id: 'create-split',
    label: 'Create Split Expense',
    mode: 'Light Mode',
    accent: 'emerald',
    src: '/screenshots/create-split.png',
    alt: 'Raqmify Create Split Expense sheet supporting Equal Split, Exact Amount, and Percentage modes',
    headline: 'Split Any Bill in Seconds',
    description:
      'Pick a group and split by Equal Split, Exact Amount (auto-calculated total as you type), or Percentage — works with even a single other member, with creator-only deletion protection.',
  },
  {
    id: 'settings-vault',
    label: 'Settings & Vault',
    mode: 'Dark Mode',
    accent: 'gold',
    src: '/screenshots/settings-dark.jpg',
    alt: 'Raqmify Settings and Security Vault screen in dark mode showing 4-digit PIN, biometric unlock, appearance modes, and PDF export',
    headline: 'Security Vault, Themes & PDF Export',
    description:
      'Lock balances behind a high-contrast 4-digit PIN capsule and fingerprint unlock, switch between Light, Dark, or System themes, toggle Reduce Transparency on the Emerald Notch Dock, and save PDFs straight to Downloads.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Is Raqmify completely free to download and use?',
    a: 'Yes. Raqmify is free to download for Android with no subscription fees or intrusive ads. Both personal expense tracking and SplitVault roommate splitting are included.',
  },
  {
    q: 'Why does Android ask permission to install from my browser?',
    a: 'Because Raqmify is distributed directly as a signed APK rather than through the Play Store, Android asks you to allow your browser to install apps once. The APK is signed with our verified Android Developer Console key (app.raqmify.finance).',
  },
  {
    q: 'How does Privacy Mode work?',
    a: 'Tap the eye icon on the Dashboard, SplitVault, or Settings to mask every Rs balance across the app instantly. You can also require your 4-digit Security PIN or fingerprint to unlock the app.',
  },
  {
    q: 'How does SplitVault handle full and partial roommate settlements?',
    a: 'SplitVault automatically nets out who owes whom across shared expenses. When settling, choose Pay full or Pay part (with 25%, 50%, or 75% quick chips and a live remaining balance), upload payment proof (Easypaisa, JazzCash, or bank transfer), and let the creditor verify in one tap. Partial payments allocate oldest-first with progress bars and expandable pair payment history.',
  },
  {
    q: 'Can anyone delete a shared group expense?',
    a: 'No. In SplitVault Activity, only the member who created and paid for a shared expense can delete it, and deletion is automatically blocked once any roommate has submitted or verified a payment so payment history is never lost.',
  },
  {
    q: 'What mobile notifications will I receive?',
    a: 'Only the 8 alerts that actually matter: being added to a group, a new split expense, payment proof submitted, net settlement proof submitted, payment approved or rejected, info requested, and balance reminders. You can toggle push notifications off anytime in Settings.',
  },
  {
    q: 'Can I export my expenses as a PDF statement?',
    a: 'Yes. Tap the PDF icon in Personal Expenses or Generate PDF Statement in Settings. Raqmify saves Raqmify_Statement_<Period>.pdf directly into your phone Downloads folder, shows a Statement downloaded notification you can tap to open, and offers quick Open and Share actions.',
  },
  {
    q: 'How do updates work after I install the APK?',
    a: 'Raqmify automatically checks GitHub Releases on launch and shows an in-app Update Available sheet whenever a newer version is published. Because every release uses the same signing key, updates install smoothly over your existing app without losing data or login state.',
  },
];
