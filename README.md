# Bakingo Logistics — Quotation Tool

A Next.js app to calculate fares and generate B2B quotations for your 3-Wheeler and 4-Wheeler logistics service.

## Features
- **Fare Calculator** — slab-based pricing for 3W & 4W with live breakdown
- **Edit Slabs** — change any rate, auto-generate 4W rates (+30%), save & apply instantly
- **Market Validation** — benchmark your rates vs Porter, local market, B2B contracts
- **Generate Quotation** — professional text quotation ready to copy/WhatsApp/email

## Setup (one time)

Make sure you have **Node.js 18+** installed. Check with:
```
node -v
```

Then run:
```bash
cd bakingo-logistics
npm install
npm run dev
```

Open your browser at: **http://localhost:3000**

## Usage
- Edit slabs in "Edit Slabs" tab — changes apply everywhere
- Enter your company name and pickup location in "Generate Quotation"
- Copy the generated text and send to Bakingo via WhatsApp / email

## Customise
All slab rates are in `src/lib/slabs.ts` — edit `DEFAULT_SLABS_3W` and `DEFAULT_SLABS_4W` to change the starting defaults.

## Build for production
```bash
npm run build
npm start
```
