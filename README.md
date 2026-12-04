# PetroStack — Oil Agency Management Software

Offline-first Windows management software for oil agencies, petrol pumps, and lubricant distributors in Pakistan. This repository contains the official bilingual (English / Urdu RTL) web landing page, interactive license activation preview, and legal/SEO pages for PetroStack.

---

## Key Features (v1)

- **100% Offline Operation** — Daily billing, party ledgers, and stock tracking run locally on Windows 10 and 11 with no internet dependency.
- **Party Ledgers (Dr / Cr)** — Track customers, suppliers, banks, vehicles, and companies with invoice-level payment matching.
- **Weighted-Average Stock & Profit Locking** — Every purchase recalculates weighted-average cost; every sale freezes the cost at the moment of sale.
- **AES-256 Encrypted Local Database** — Protected local storage with encrypted `.oab` backups and optional Google Drive sync.
- **Staff Permissions & Audit Trail** — Role-based screen/action access per operator with timestamped change logs.
- **Print & PDF Export** — Direct printing to office or 80mm thermal printers, plus branded PDF export in `A4`, `A5`, and `80mm`.
- **Keyboard-First Billing** — Configurable shortcuts (`F1`–`F5`, `Ctrl+N`, `Ctrl+P`) for fast counter operations.
- **Offline RS256 License Activation** — 7-day free trial followed by hardware-bound offline license key activation.

---

## Upcoming Features (V2 Roadmap)

- **WhatsApp Integration for Invoices & Reports**
  - Send customer invoices, payment receipts, and party ledger statements directly to WhatsApp from the app.
  - Scheduled or one-click daily closing reports and low-stock alerts via WhatsApp.
- **Full Petrol Pump Management**
  - Nozzle & dispenser meter readings (opening/closing shifts).
  - Underground tank dip-chart calibration, stock reconciliation, and evaporation/variance tracking.
  - Shift-wise attendant cash & credit settlement.
- **Additional V2 Enhancements**
  - Multi-branch / multi-depot consolidation and synced reporting.
  - Automated recurring customer reminders for overdue *udhaar* balances.
  - Enhanced financial analytics (product-wise margin trends, credit aging, and monthly tax/expense summaries).

---

## Tech Stack (Web Frontend)

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`/`, `/terms`, `/privacy`)
- **Animations:** Framer Motion v12 (scroll reveals + `prefers-reduced-motion` support)
- **Icons & Notifications:** Heroicons (`@heroicons/react`), custom brand SVGs, `react-hot-toast`
- **i18n:** Built-in English (`LTR`) and Urdu (`RTL` with Noto Nastaliq Urdu) switcher

---

## Project Structure

```text
public/
  robots.txt             # Search engine crawl rules
  sitemap.xml            # Sitemap for /, /terms, /privacy
src/
  components/
    icons/BrandIcons.jsx # WhatsApp, Instagram, and GitHub SVG icons
    mockups/             # Interactive desktop app & feature previews
    Header.jsx           # Sticky navbar with language toggle
    Hero.jsx             # Framed app preview & primary download CTA
    SocialProof.jsx      # Key offline, encryption, trial, and print highlights
    Problem.jsx          # Paper khata pain points
    Features.jsx         # Core, security, and counter-speed features
    Steps.jsx            # 4-step onboarding & license activation flow
    LicenseActivation.jsx# Interactive Machine ID & RS256 activation preview
    Faq.jsx              # Expandable FAQ accordion
    FinalCta.jsx         # Bottom call-to-action band
    Footer.jsx           # Navigation, social links, and legal links
    Loading.jsx          # Minimal startup splash loader
    Reveal.jsx           # Scroll-triggered reveal components
  config/
    site.js              # Installer download URL, WhatsApp, Instagram, GitHub
    media.js             # Optional real screenshots and testimonials
    branding.js          # Brand configuration
  i18n/
    en.js                # English copy (landing + legal pages)
    ur.js                # Urdu copy (landing + legal pages)
    LanguageProvider.jsx # Persisted LTR/RTL language context
  pages/
    LandingPage.jsx      # Main product landing page
    LegalPage.jsx        # Shared Terms of Service & Privacy Policy page
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint codebase
npm run lint
```

---

## Configuration

Update `src/config/site.js` to customize:
- `downloadUrl` — Direct Windows installer download link
- `whatsapp` / `phoneDisplay` — Support & license request number
- `instagramUrl` / `githubUrl` — Social and repository links

---

## Author

Developed by **Muhammad Rabee**  
- GitHub: [@Muhammad-Rabee](https://github.com/Muhammad-Rabee)  
- Instagram: [@2x.designers](https://instagram.com/2x.designers)
