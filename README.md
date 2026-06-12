# ChainView — Cross-Chain Portfolio Tracker

Track any wallet across Ethereum, Polygon, Base, Arbitrum, and BNB Chain instantly.
No login. No wallet connection. Just paste an address.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Requirements

- **Moralis API key** (free) — https://moralis.io
  - Sign up → Web3 APIs → copy your API key
  - Paste it into the UI when prompted (saved in localStorage)

## Features

- Token balances across 5 chains
- USD valuations via CoinGecko (free, no key needed)
- NFT counts per chain
- Portfolio distribution chart
- Filter by chain
- Works with any public wallet address

## Deploy to Netlify

```bash
npm run build
# Upload the dist/ folder to Netlify
```

Or connect your GitHub repo to Netlify for auto-deploys.

## Stack

- React + Vite
- Recharts (portfolio chart)
- Moralis API (on-chain data)
- CoinGecko API (prices)
- No backend, no database
