"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { TrendingUp, TrendingDown } from "lucide-react";

type ApiResponse = {
  success: boolean;
  data?: any;
  error?: any;
};

export default function TokenAnalysisPage() {
  const params = useParams();
  const search = (params?.token || "").toString().trim();

  const [json, setJson] = useState<ApiResponse | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const demoUrl = `http://localhost:4000/token/${search}/analyze`;

  useEffect(() => {
    if (!search) return;
    let mounted = true;

    (async () => {
      setLoading(true);

      try {
        const res = await fetch(demoUrl);
        if (!mounted) return;
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`API error ${res.status}: ${txt}`);
        }
        const data = (await res.json()) as ApiResponse;
        if (!mounted) return;
        setJson(data);
      } catch (err: any) {
        console.log("Error fetching token analysis:", err);
        setError(true);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [search]);

  if (!search) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-black text-white">
        <p className="text-lg">No search query provided.</p>
        <Link href="/" className="mt-4 text-indigo-400 underline">
          Go back
        </Link>
      </main>
    );
  }

  // show a focused loading indicator while the async request runs
  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white p-6">
        <header className="max-w-6xl mx-auto mb-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 no-underline">
              <div className="w-10 h-10 rounded-md bg-black/40 flex items-center justify-center border border-neutral-800">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-lg font-semibold">TokenLyzer</span>
            </Link>
          </div>
        </header>

        <div className="flex items-center justify-center h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div
              role="status"
              aria-live="polite"
              className="w-12 h-12 rounded-full border-4 border-t-transparent border-white animate-spin"
            />
            <div className="text-sm text-neutral-300">Analyzing token…</div>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-extrabold tracking-tight mb-4 animate-pulse">
            Oops
          </h1>
          <p className="text-xl mb-6">
            We couuldn't find the token you're looking for.
          </p>

          <Link
            href="/"
            className="inline-block px-6 py-3 bg-white text-black rounded-lg shadow hover:bg-gray-200 transition"
          >
            Analyze another token
          </Link>
        </div>
      </div>
    );
  }

  const data = json?.data;
  const name = data?.token_name ?? data?.token_symbol ?? "Unknown Token";
  const address = data?.token_address ?? search;

  const sentiment: string = (data?.sentiment ?? "NEUTRAL / HOLD")?.toString();

  const overall_analysis: string =
    (data?.overall_analysis && data.overall_analysis.toString()) ||
    (data?.analysis && data.analysis.toString()) ||
    "";
  const liquidity_analysis: string =
    (data?.liquidity_analysis && data.liquidity_analysis.toString()) || "";
  const trading_volume_analysis: string =
    (data?.trading_volume_analysis &&
      data.trading_volume_analysis.toString()) ||
    "";
  const price_movement_analysis: string =
    (data?.price_movement_analysis &&
      data.price_movement_analysis.toString()) ||
    "";
  const volatility_analysis: string =
    (data?.volatility_analysis && data.volatility_analysis.toString()) || "";

  const priceChangePct = Number(data?.price_change_in_24h_pct ?? NaN);
  const isPositive = priceChangePct >= 0;
  const formattedChange = Math.abs(priceChangePct).toFixed(2);
  // info numbers
  const price = Number(data?.current_price_usd ?? NaN);
  const vol24 = Number(data?.volume_24h ?? NaN);
  const liquidity = Number(data?.liquidity_usd ?? NaN);
  const volatility = Number(data?.volatility_percentage ?? NaN);
  const format = (v?: number, digits = 2) =>
    Number.isFinite(v)
      ? v!.toLocaleString(undefined, { maximumFractionDigits: digits })
      : "—";

  return (
    <main className="min-h-screen bg-black text-white p-6">
      {/* header */}
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 no-underline">
            <div className="w-10 h-10 rounded-md bg-black/40 flex items-center justify-center border border-neutral-800">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold">TokenLyzer</span>
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* token title + address row */}
        <section className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">{name}</h2>
            <div className="mt-1 flex items-center gap-3 text-sm text-neutral-400">
              <span className="font-mono text-xs break-all">{address}</span>
              <CopyAddressBtn address={address} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-neutral-800 text-sm text-white hover:bg-neutral-700 transition"
            >
              Analyze another token
            </Link>
          </div>
        </section>

        {/* sentiment + analysis grid */}
        <section>
          <div className="grid grid-cols-4 grid-rows-2 gap-4">
            {/* Large sentiment + overall analysis card (spans 2x2) */}
            <div
              className={`col-span-2 row-span-2 p-6 rounded-lg shadow-sm border flex flex-col justify-center ${
                /buy/i.test(sentiment)
                  ? "bg-emerald-900 border-emerald-700"
                  : /sell/i.test(sentiment)
                  ? "bg-rose-900 border-rose-700"
                  : "bg-amber-900 border-amber-700"
              }`}
            >
              <div>
                <div className="text-xs text-neutral-200 uppercase">
                  Recommendation
                </div>
                <div className="mt-3 text-3xl font-bold">
                  {sentiment ?? "NEUTRAL / HOLD"}
                </div>
              </div>

              <div className="mt-6 text-sm text-neutral-100">
                <div className="font-semibold mb-2">Overall analysis</div>
                <div className="text-sm text-neutral-200">
                  {overall_analysis || "No overall analysis provided."}
                </div>
              </div>
            </div>

            {/* Right column: two rows each containing two small analysis cards */}
            <div className="col-span-2 row-span-2 grid grid-rows-2 gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-neutral-850 border border-neutral-800/60">
                  <div className="text-sm font-semibold mb-2">
                    Price movement
                  </div>
                  <div className="text-sm text-neutral-300">
                    {price_movement_analysis || "No price movement analysis."}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-neutral-850 border border-neutral-800/60">
                  <div className="text-sm font-semibold mb-2">
                    Trading volume
                  </div>
                  <div className="text-sm text-neutral-300">
                    {trading_volume_analysis || "No trading volume analysis."}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-neutral-850 border border-neutral-800/60">
                  <div className="text-sm font-semibold mb-2">Liquidity</div>
                  <div className="text-sm text-neutral-300">
                    {liquidity_analysis || "No liquidity analysis."}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-neutral-850 border border-neutral-800/60">
                  <div className="text-sm font-semibold mb-2">Volatility</div>
                  <div className="text-sm text-neutral-300">
                    {volatility_analysis || "No volatility analysis."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* token info 2x2 grid */}
        <section>
          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              title="Price in USD"
              value={Number.isFinite(price) ? `$${format(price, 4)}` : "—"}
            >
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUp size={16} />
                ) : (
                  <TrendingDown size={16} />
                )}
                <span>{formattedChange}% in last 24 hours</span>
              </div>
            </InfoCard>

            <InfoCard
              title="Volume (24h)"
              value={Number.isFinite(vol24) ? `$${format(vol24, 2)}` : "—"}
            >
              {Number.isFinite(vol24)
                ? `24h trading volume: $${format(vol24, 2)}`
                : "No volume data."}
            </InfoCard>

            <InfoCard
              title="Liquidity"
              value={
                Number.isFinite(liquidity) ? `$${format(liquidity, 2)}` : "—"
              }
            >
              {Number.isFinite(liquidity)
                ? `Estimated liquidity: $${format(liquidity, 2)}`
                : "No liquidity data."}
            </InfoCard>

            <InfoCard
              title="Volatility"
              value={
                Number.isFinite(volatility) ? `${format(volatility, 2)}%` : "—"
              }
            >
              {Number.isFinite(volatility)
                ? `24h volatility (approx): ${format(volatility, 2)}%`
                : "Volatility data unavailable."}
            </InfoCard>
          </div>
        </section>
      </div>
    </main>
  );
}

function CopyAddressBtn({ address }: { address: string }) {
  const [copied, setCopied] = React.useState(false);

  async function doCopy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      onClick={doCopy}
      className="text-xs px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 transition text-neutral-200"
      title="Copy address"
      type="button"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function InfoCard({
  title,
  value,
  children,
}: {
  title: string;
  value: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="p-4 rounded-lg bg-neutral-850 border border-neutral-800/60">
      <div className="text-xs text-neutral-400">{title}</div>
      <div className="mt-2 text-lg font-semibold">{value}</div>
      <div className="mt-2 text-sm text-neutral-300">{children}</div>
    </div>
  );
}
