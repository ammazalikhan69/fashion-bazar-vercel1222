# Fashion Bazar — Vercel Deployment Guide

## Quick Deploy to Vercel

### Option 1: Drag & Drop (Easiest)
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Drag this entire `fashion-bazar-vercel` folder into the upload area
4. Click **Deploy** — done!

### Option 2: GitHub → Vercel
1. Create a new GitHub repository
2. Upload all files from this folder to the repo
3. Go to [vercel.com](https://vercel.com) → **"Add New Project"** → Import from GitHub
4. Select your repo → Click **Deploy**

## Build Settings (Vercel auto-detects these)
| Setting | Value |
|---------|-------|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

## WhatsApp Number
To update the WhatsApp number, edit:
`src/components/WhatsAppButton.tsx` → change `+1234567890` to your number

## Local Development
```bash
npm install
npm run dev
# Opens at http://localhost:3000
```

## Folder Structure
```
fashion-bazar-vercel/
├── public/           ← Product images & static assets
│   └── images/       ← All product & category photos
├── src/
│   ├── components/   ← Navbar, Footer, ProductCard, WhatsAppButton
│   ├── data/         ← products.ts — edit to update product catalog
│   ├── pages/        ← Home, Shop, ProductDetail
│   └── index.css     ← Theme colors & global styles
├── index.html
├── package.json
├── vite.config.ts
├── vercel.json       ← SPA routing (required for wouter)
└── tsconfig.json
```
