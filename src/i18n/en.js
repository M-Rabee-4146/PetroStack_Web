export default {
  switchLabel: 'اردو',
  switchAria: 'اردو میں دیکھیں',
  nav: { problem: 'The problem', features: 'Features', steps: 'How it works', license: 'Activation', faq: 'Questions', menu: 'Menu' },
  download: {
    short: 'Download',
    long: 'Download 7-day free trial',
    pendingTitle: 'The download link is coming soon.',
    pendingBody: 'Get the installer on WhatsApp',
    message: 'Hi, please send me the PetroStack trial installer.',
  },
  hero: {
    title: 'Know every rupee in your oil agency, without fear of a lost khata.',
    body: 'PetroStack keeps your sales, purchases, party ledgers and stock on your own Windows PC. It is encrypted, backed up, and works with no internet.',
    seeHow: 'See how it works',
    note: 'For Windows 10 and 11. The 7-day trial starts when you first open the app.',
  },
  proof: {
    label: 'What you can count on',
    items: [
      { value: '100%', text: 'of daily billing, ledgers and stock works offline' },
      { value: 'AES-256', text: 'encryption protects the database on your PC' },
      { value: '7 days', text: 'free trial to test it on your own PC' },
      { value: 'A4 · A5 · 80mm', text: 'PDFs for office printers and thermal rolls' },
    ],
    reviews: 'What agencies say',
  },
  problem: {
    title: 'A paper khata does not tell you when you are losing money.',
    body: 'Rates change, credit piles up, and the mistake shows itself weeks later.',
    items: [
      {
        title: 'Udhaar slips through',
        text: 'A slip goes missing, or a payment is written against the wrong party. Night-time tallying takes hours.',
        cost: 'You pay in money never collected and arguments with customers.',
      },
      {
        title: 'Profit looks bigger than it is',
        text: 'You buy at two depot rates in one week, then price the sale from only one of them.',
        cost: 'You pay in margin you thought you had.',
      },
      {
        title: 'Records can vanish or change',
        text: 'An entry is edited quietly. A register gets damaged. A hard drive fails.',
        cost: 'You pay in leakage you cannot trace and years of history.',
      },
    ],
  },
  rate: {
    title: 'Try it: what did you really earn?',
    body: 'You bought 10,000 litres at Rs. 250. Then the depot rate changed and you bought 5,000 more. Now you sell 8,000 litres.',
    newRate: 'Second purchase rate, per litre',
    sellRate: 'Your selling rate, per litre',
    avg: 'True average cost per litre',
    guess: 'Profit if you count only the old rate',
    real: 'Real profit on 8,000 litres',
    gap: 'The difference',
    below: 'You are selling below the newest depot rate. Refilling will cost more than you are charging.',
    foot: 'PetroStack does this on every purchase, and freezes the cost on each sale so old profit figures never shift.',
  },
  features: {
    title: 'One program for the whole counter',
    body: 'Seven things you do by hand today, handled in one place.',
    ledger: {
      title: 'Every party in one ledger',
      text: 'Customers, suppliers, banks, vehicles and companies, each with a clear Dr or Cr balance. Match payments to the exact invoices they settle.',
      benefit: 'You can answer "how much is left?" in seconds.',
    },
    profit: {
      title: 'Stock that knows its real cost',
      text: 'Each purchase updates the weighted-average cost. Each sale reduces stock and locks the cost at that moment. Low items are flagged.',
      benefit: 'Profit reports stay true even when rates move.',
    },
    liquidity: {
      title: 'Your position on one screen',
      text: 'Net worth, available balance, receivables, payables and expenses update as you work, with charts and exact rupee amounts.',
      benefit: 'You decide on today’s numbers, not last month’s.',
    },
    safetyTitle: 'Built so your records stay yours',
    backup: {
      title: 'Encrypted backups',
      text: 'Save a locked .oab backup file, schedule backups, or send them to your own Google Drive. Restore on a new PC if the old one fails.',
      benefit: 'A dead computer does not end your history.',
    },
    audit: {
      title: 'Staff permissions and audit trail',
      text: 'The admin chooses which screens and actions each operator gets. Changes are logged with name and time.',
      benefit: 'You know who did what.',
    },
    print: {
      title: 'Print & PDF export',
      text: 'Print directly to office or 80mm thermal printers, or export branded PDF invoices and reports in A4, A5, and 80mm.',
      benefit: 'Hand the customer a clean slip or share a PDF on WhatsApp in one click.',
    },
    keys: {
      title: 'Fast keyboard billing',
      text: 'Open any screen and add, search or print without reaching for the mouse. You can change the shortcuts.',
      benefit: 'Shorter queues at busy hours.',
    },
  },
  steps: {
    title: 'Start in four steps',
    body: 'Try it on your own PC before you decide anything.',
    items: [
      {
        title: 'Install and open',
        text: 'Download the Windows installer and create your admin account. Your free trial begins.',
      },
      { title: 'Enter what you have today', text: 'Add your current stock and each party’s opening Dr or Cr balance.' },
      {
        title: 'Bill as usual',
        text: 'Record sales, purchases, payments and expenses. The ledgers and stock update themselves.',
      },
      {
        title: 'Activate your license',
        text: 'Send your Machine ID on WhatsApp and paste your offline key to unlock permanently.',
      },
    ],
  },
  license: {
    title: 'How to Activate Your PetroStack License',
    body: 'Start with a 7-day free trial. One offline key unlocks your PC with zero internet dependency.',
    steps: [
      { title: 'Copy your Machine ID', text: 'Open PetroStack and copy your hardware code from the top banner or Settings.' },
      { title: 'Send it on WhatsApp', text: 'Share your Machine ID to receive a signed key bound to your PC.' },
      { title: 'Paste and unlock', text: 'Paste the key in Activate License and click Verify.' },
    ],
    guarantees: ['7-day free trial', '100% offline verification', 'Data & .oab backups stay yours'],
    whatsappBtn: 'Request License on WhatsApp',
    whatsappMsg: 'Assalam-o-Alaikum! I want to activate PetroStack. My Machine ID is:',
    previewTitle: 'License Activation',
    previewSub: 'Offline RS256 verification',
    trialBadge: '7-Day Trial',
    verifiedBadge: 'Verified · Offline',
    machineLabel: 'Machine ID',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    pasteLabel: 'License Key',
    fillDemo: 'Fill sample',
    activateBtn: 'Verify & Activate',
    toastCopied: 'Machine ID copied to clipboard',
    toastEmpty: 'Paste a license key first (or click "Fill sample")',
    toastVerified: 'RS256 Signature Verified — Software Unlocked!',
  },
  faq: {
    title: 'Questions before you try',
    body: 'Anything else? Ask on WhatsApp.',
    ask: 'Ask on WhatsApp',
    message: 'Hi, I have a question about PetroStack.',
    items: [
      {
        q: 'Does it work without internet?',
        a: 'Yes. Billing, ledgers, stock and PDF export all run offline. You need internet only if you choose Google Drive backup.',
      },
      {
        q: 'Where is my data kept?',
        a: 'In an encrypted database on your own computer. If you connect Google Drive, backups go to a private app folder in your account.',
      },
      {
        q: 'What if my PC breaks?',
        a: 'Install PetroStack on another PC and restore your latest .oab backup. Your business records and the operator names on them come back. Keep a recent backup outside the old PC.',
      },
      {
        q: 'Can I limit what my staff can do?',
        a: 'Yes. The admin controls which screens and actions each operator can use, and the audit trail records changes.',
      },
      {
        q: 'What happens when the trial or license ends?',
        a: 'After expiry you get a 7-day grace period. After that, new entries are locked, but you can still read your records and export a backup.',
      },
      {
        q: 'How much does a license cost?',
        a: 'Message us on WhatsApp for current pricing. Each license is tied to your computer.',
      },
    ],
  },
  cta: {
    title: 'Close tonight’s accounts knowing the numbers are right.',
    body: 'Run PetroStack free for 7 days on your own PC, or ask for a walkthrough on WhatsApp.',
    whatsapp: 'WhatsApp us',
    message: 'Hi, I would like a walkthrough of PetroStack for my oil agency.',
  },
  footer: {
    about: 'Offline management software for oil agencies, petrol pumps and lubricant distributors in Pakistan.',
    page: 'On this page',
    contact: 'Contact',
    legal: 'Legal',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    developed: 'Developed by',
    rights: 'All rights reserved.',
  },
  legal: {
    backHome: 'Back to home',
    updated: 'Last updated: December 2026',
    terms: {
      title: 'Terms of Service',
      description: 'Terms of Service and software licensing terms for PetroStack desktop software.',
      intro: 'These terms govern your use of the PetroStack website and Windows desktop application.',
      sections: [
        {
          heading: '1. License & Free Trial',
          body: 'PetroStack includes a 7-day free trial starting when you first open the application. After the trial, continued data entry requires a paid offline license key bound to your computer’s Machine ID.',
        },
        {
          heading: '2. Grace Period & Data Access',
          body: 'If a license expires, PetroStack provides a 7-day grace period. Afterward, new entries are paused, while existing records remain readable and .oab backup export stays unlocked.',
        },
        {
          heading: '3. Backups & Responsibility',
          body: 'Your database is stored locally on your Windows PC. You are responsible for keeping recent .oab backups outside your primary drive or connecting your own Google Drive account.',
        },
        {
          heading: '4. Acceptable Use',
          body: 'Each license is issued for one agency computer unless agreed otherwise. Reverse engineering, redistributing license keys, or tampering with signature verification is prohibited.',
        },
        {
          heading: '5. Contact & Support',
          body: 'For licensing, transfers to a replacement PC, or support, contact us on WhatsApp at +92 329 4374253.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      description: 'Privacy Policy for PetroStack offline oil agency management software.',
      intro: 'PetroStack is built offline-first so your business records stay on your own computer.',
      sections: [
        {
          heading: '1. Local-First Data Storage',
          body: 'All sales, purchases, party ledgers, stock, and operator logs are stored in an AES-256 encrypted database on your own Windows PC. We do not host or read your business ledger.',
        },
        {
          heading: '2. Offline License Activation',
          body: 'When you request a license on WhatsApp, we only collect your Machine ID and agency name to sign your RS256 offline license key.',
        },
        {
          heading: '3. Optional Google Drive Backups',
          body: 'If you choose to connect Google Drive inside the app, encrypted .oab backups are uploaded directly to a private app folder in your own Google account.',
        },
        {
          heading: '4. Website Preferences',
          body: 'This website stores only your selected language (English or Urdu) in browser localStorage. We do not use advertising trackers.',
        },
      ],
    },
  },
}
