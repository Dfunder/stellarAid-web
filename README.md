# StellarAid

Blockchain-powered crowdfunding for global impact: transparent, borderless, and secure.
StellarAid is an open-source, decentralized crowdfunding platform built on the Stellar Network and Soroban smart contracts. It enables creators to raise funds in XLM or any Stellar-based asset, while donors enjoy transparent, verifiable on-chain contributions.
Whether it is humanitarian campaigns, community causes, startups, or global charity projects, StellarAid brings trust, transparency, and financial accessibility to fundraising.

# About StellarAid

StellarAid empowers individuals and organizations to launch fundraising campaigns with full blockchain transparency.
The platform supports multi-asset contributions, verifiable donation trails, automated fund releases through Soroban smart contracts, and wallet-based authentication.

- Decentralized and Secure: Wallet-based login, non-custodial flows
- Multi-Asset Support: XLM, USDC, NGNT, custom Stellar assets
- Transparent: Every donation visible and verifiable on-chain
- Modular and Open Source: Easy for contributors and developers

# Organization Repositories

- stellarAid-web -> Frontend DApp (Next.js + Stellar SDK)
  - Wallet connection (Freighter, Albedo, Lobstr)
  - Campaign discovery and donation dashboard
  - Creator dashboard for managing projects
  - Admin UI for approvals and moderation

- the repo includes:

```
/docs        -> Technical documentation
/examples    -> Sample integrations
/scripts     -> Dev and deployment utilities
```

# How StellarAid Works

- 1. User connects Stellar wallet (Freighter, Albedo, Lobstr)
- 2. Creator launches a campaign -> stored in backend + contract ref
- 3. Donors contribute using Stellar assets
- 4. Soroban contract escrows funds safely
- 5. Creators withdraw funds securely on-chain
- 6. Admin tools handle verification, fraud detection and analytics
  Everything is transparent, globally accessible, and verifiable.

# Tech Stack

### Frontend DApp

- Next.js
- Stellar Wallet SDK and Soroban Kit
- TailwindCSS
- React Query + Zustand

### Data Layer

- PostgreSQL for core data
- Redis for caching + session flow
- Optional IPFS for media (campaign images, proofs)

# Roadmap

### Phase 1 (MVP)

- User registration + wallet login
- Create and approve campaigns
- Donate using XLM/USDC
- Basic dashboard and on-chain transparency
- Core Soroban contract (escrow + withdraw)

### Phase 2

- Email verification + KYC workflow
- Advanced analytics
- Multi-asset campaign support
- Dispute handling
- Social login (GitHub/Twitter/Discord)

### Phase 3

- Automated payout schedules
- Community governance
- Cross-border NGO support
- Trust badges and identity verification

### Phase 4

- AI-driven fraud scoring
- Multi-chain campaign expansion
- Ecosystem grant program

# Development

## Getting Started

### Prerequisites

- Node.js 20.9.0 or newer
- npm, included with Node.js

### Install and run

```bash
git clone https://github.com/Dfunder/stellarAid-web.git
cd stellarAid-web
npm install
npm run dev
```

Open `http://localhost:3000` to view the app.

Copy `.env.example` to `.env.local` if you need local environment values. Set `NEXT_PUBLIC_SITE_URL` to your deployment URL for canonical metadata and `robots.txt`, and note that `/api/health` probes `NEXT_PUBLIC_API_BASE_URL` and `NEXT_PUBLIC_SOROBAN_RPC_URL` whenever they are configured (returning `503` if an upstream is unreachable). See [docs/configuration.md](docs/configuration.md) for which values are safe for the browser bundle and which must stay server-only.

### Local quality gate

Run `npm run lint`, `npm test` and `npm run build` before opening a pull request.

## Prerequisites

- Node.js >= 20.9.0 (see `.nvmrc`)

## Setup

```bash
npm install
npm run dev
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run type-check` | Check TypeScript types without emitting files |
| `npm run build` | Check types and create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run Vitest with coverage reporting |

# Contributing

StellarAid is fully open-source and welcomes contributions from:

- Blockchain engineers
- Rust/Soroban developers
- Full-stack devs
- Designers and documentation writers
- Community moderators

See CONTRIBUTING.md for contribution workflow, code style, and development setup.

# Security

Please do not report security vulnerabilities in public issues, pull requests, or discussions. Report them privately as described in [SECURITY.md](SECURITY.md).

# License

StellarAid is released under the [MIT License](LICENSE), allowing free use, modification, and distribution with attribution.

# Join the StellarAid Journey

Together, we can expand access to transparent, borderless fundraising, empowering communities and creators worldwide.

## Setup

```bash
git clone https://github.com/Dfunder/stellarAid-web.git
cd stellarAid-web
npm ci
npm run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest suite |
| `npm run test:coverage` | Run tests with coverage |
