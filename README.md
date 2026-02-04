# CryptoDash: Real-Time Crypto Tracker

A cryptocurrency dashboard built with **Next.js 16**, **Tailwind CSS**, and **Shadcn/UI**. This project fetches live market data from the **CoinGecko API** to provide instant price updates and detailed insights for top digital assets.

## ✨ Features

- **Real-Time Listing**: Displays Bitcoin, Ethereum, Dogecoin, Cardano, and Solana with live prices and 24h percentage changes.
- **Server-Side Rendering (SSR)**: Initial data is prefetched on the server for optimal SEO and performance.
- **Dynamic Routing**: Dedicated detail pages for each coin showing 24h highs and lows.
- **Graceful Error Handling**: Custom error boundaries to handle API rate limits (common with the free CoinGecko tier).
- **Modern UI**: Built with Shadcn/UI and Radix Primitives for a professional, accessible, and responsive experience.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Components**: Shadcn/UI (Radix UI)
- **Icons**: Lucide React
- **API**: CoinGecko API (v3)

## 🚀 Getting Started

Follow these steps to get the project running locally.

### 1\. Clone the repository

```bash
git clone
cd crypto-dashboard
```

### 2\. Install dependencies

```bash
npm install
```

### 3\. Environment Variables

Create a .env.local file in the root directory. While the CoinGecko Public API doesn't strictly require a key for low-volume testing, adding one helps avoid rate limiting.

```bash
NEXT_PUBLIC_API_URL=https://api.coingecko.com/api/v3
NEXT_PUBLIC_API_KEY=your_coingecko_demo_api_key_here
```

### 4\. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🧠 Design Decisions & Assumptions

### 1\. Server-Side Rendering (SSR) vs. Client-Side

I fetch the main dashboard data using **SSR** as requested . This ensures that the user sees the latest prices immediately upon page load without waiting for a client-side spinner. It also makes the dashboard more SEO-friendly.

### 2\. Handling CoinGecko Rate Limits

The free tier of the CoinGecko API is limited.

- **Assumption**: I assumed the app might occasionally hit these limits.
- **Decision**: I implemented a global error.tsx and loading.tsx to provide a polished user experience even when the API is throttled.

### 3\. Selection of Predefined Coins

Since the brief required 5 predefined coins, I hardcoded their IDs (bitcoin, ethereum, etc.) in a constant. However, the architecture is modular enough that adding new IDs to the array will automatically update the UI.

### 4\. Styling Choice

I opted for **Shadcn/UI** because it provides high-quality, accessible primitives that don't bloat the bundle size. The dashboard uses a "Card and Table" layout, which is the industry standard for financial data visualization.

## 🚧 Known Limitations & Future Improvements

- **Caching**: Currently uses cache: 'no-store' for real-time data. In a production environment, I would implement a 30-60 second revalidation period to reduce API load.
- **Graphs**: Adding recharts to display 7-day price trends (Sparklines) would be the next logical step.
