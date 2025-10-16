# TokenLyzer Showcase

Small frontend for providing a google-like search engine to analyze on the address input, and provide the analysis result based on the token data

## Tech stack

- Next + TypeScript
- Tailwind CSS for utility-first styling
- shadcn-ui for accessible UI primitives
- React Router (or a lightweight router) for page navigation

## Install & run (macOS)

```bash
# from project root
npm install

# development server (Vite default port 5173)
npm run dev


Default dev URL: http://localhost:3000
```

## Pages / routes

- Search engine (/)

  - Minimal, google-like search engine allowing user input of token address

- Listing detail (/analysis/:token)

  - Analysis page on the token provided. Provide info such as sentimental analysis, token price, volume, liquidity and volatility.
  - Token not found page will be provided if invalid token entered
