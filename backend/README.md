# 🏡 TokenLyzer — Backend

## 📘 Summary

Backend for the **TokenLyzer** service built with **NestJS + TypeScript**.

- Integrates with:
  - **The Graph** —To query PancakeSwap subquery
  - **OpenAI** — For token analysis
- Exposes REST endpoints for frontend to retrieve token analysis based on the trading activities

---

## ⚙️ Tech Stack

- **Node.js** (v16+ / v18+ recommended)
- **NestJS** (framework)
- **TypeScript**
- **@nestjs/axios** — for `HttpService` + `RxJS firstValueFrom`
- **ConfigService** — for environment configuration

---

## 🚀 Getting Started (macOS)

### Step 1: Clone and Install

```bash
git clone <repo-url>
cd backend
npm install
```

### Step 2: Environment Setup

Refer to .env.example file in the backend folder and create a env. file or set environment variables directly.

```bash example.env
## Use TheGraph API key
GRAPHQL_PROVIDER_APIKEY=<THEGRAPH_API_KEY>
## Use OpenAI api key
OPENAI_API_KEY=<REPLACE_WITH_OPENAI_API_KEY>
```

### Step 3: Run server

```
npm run start
```

##

## API behaviors

### Request for the hostaway API

```bash
curl --location 'http://localhost:4000/token/{token_address}/analyze'
```

Response for the Anayze API

<details>
  <summary>Click to view JSON data</summary>

```json
{
  "success": true,
  "data": {
    "token_address": "0x152649ea73beab28c5b49b26eb48f7ead6d4c898",
    "token_name": "PancakeSwap Token",
    "token_symbol": "Cake",
    "current_price_usd": 3.095207242168439,
    "price_change_in_24h_pct": -0.0269003725332722,
    "volume_24h": 101930118.03567378,
    "liquidity_usd": 261996.45025163743,
    "volatility_percentage": 5.031429374146586,
    "sentiment": "BUY",
    "overall_analysis": "Based on the calculated metrics, the token receives a BUY rating due to a positive trading volume and relatively stable price movement in the last 24 hours.",
    "liquidity_analysis": "With a total liquidity of $261,996, the token falls within the $20M–50M range, indicating a moderate level of liquidity which can support regular trading activities.",
    "trading_volume_analysis": "The 24-hour trading volume of $101,930,118 shows significant market activity, reflecting a high level of interest and participation from traders and investors.",
    "price_movement_analysis": "The token's price experienced a slight decrease of -0.03% in the last 24 hours, indicating relatively stable price movements with minor fluctuations.",
    "volatility_analysis": "The calculated volatility percentage of 5.03% suggests moderate price fluctuations on an annualized basis, indicating a reasonable level of risk associated with holding the token."
  }
}
```

</details>

## AI Agent

I created a simple analyst agent which will analyze the token data based on their price, volume, liqudity and volatility. Analysis result is populated and shown in frontend

You need to include you OPEN AI api key to make it work.
