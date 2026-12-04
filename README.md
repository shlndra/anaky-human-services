# Anaky Human Services Greater Cleveland — Official Website

A Next.js 16 website for **Anaky Human Services Greater Cleveland**, a HIPAA- and OSHA-compliant medical logistics company providing reliable, on-time pharmaceutical and medication delivery for nursing homes and assisted living facilities across Ohio, contracted with **Polaris Rx**.

## Key Features

- **Branded Fleet Showcase (`/images/hero-fleet-van.jpg`, `/images/fleet-corridor-lineup.jpg`)**: Interactive fleet section highlighting high-roof Sprinter route vans and rapid-response hybrid crossovers carrying the official **Anaky Human Services System · Greater Cleveland** logo.
- **HIPAA & OSHA Compliance Highlights**: Tamper-evident sealed pharmacy totes, insulated courier pouches, and chain-of-custody workflow alignment with **Polaris Rx**.
- **11-City Ohio Service Corridor Directory**: Filterable coverage across **Maple Heights, Beachwood, Randall, Cleveland Heights, Euclid, Geneva, Madison, Conneaut, Hudson, Dover, and New Philadelphia** with one-click quote pre-fill.
- **Facility Quote Request Form (`POST /api/quote`)**: Streamlined 5-field form (`Facility / Company Name`, `Contact Name`, `Phone / Email`, `Location`, `Delivery Details`) with server-side validation, generated reference ID (`AHS-QT-XXXXXX`), copyable summary, and pre-filled `mailto:anakyhhs@gmail.com` dispatch action. Emits `quote_request.submitted` and `quote_request.duration_ms` custom metrics via `@vercel/functions`.
- **Drive With Us (`/drive-with-us`, `POST /api/driver-profile`)**: Independent medical courier information page detailing vehicle, license, insurance, and HIPAA/OSHA requirements alongside a driver interest profile form (`AHS-DRV-XXXXXX`, informational-only notice, no phone calls accepted) emitting `driver_profile.submitted` and `driver_profile.duration_ms` custom metrics.
- **Direct Contact & Dispatch Desk**: Clickable Office (`(646) 300-4901`), Executive Director (`(330) 242-8030`), and Email (`anakyhhs@gmail.com`) access across header, hero, contact section, and footer.

## Tech Stack

- **Framework**: Next.js 16.4.6 (App Router, TypeScript, Cache Components + Partial Prefetching)
- **Styling**: Tailwind CSS v4 + Google Fonts (`Outfit`, `Plus Jakarta Sans`)
- **Icons**: Lucide React
- **Observability**: `@vercel/functions` Custom Metrics (`metric()`)
- **API Routes**: `/api/health`, `/api/quote`, `/api/driver-profile`

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```
