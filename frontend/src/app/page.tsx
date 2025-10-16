"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = query.trim();
    if (!value) return;
    router.push(`/analysis/${encodeURIComponent(value)}`);
  };

  return (
    <main className="min-h-screen bg-black text-white relative">
      {/* Top-left logo + title */}
      <header className="absolute top-6 left-6">
        <a href="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 rounded-md bg-neutral-900 flex items-center justify-center shadow-md">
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
        </a>
      </header>

      {/* Center search area */}
      <div className="min-h-screen flex items-center justify-center px-4">
        <form
          className="w-full max-w-3xl"
          aria-label="Token search"
          onSubmit={handleSubmit}
        >
          <div className="bg-black rounded-3xl px-6 py-8 shadow-xl border border-neutral-800/30">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <input
                  name="search"
                  type="text"
                  aria-label="Enter token address"
                  placeholder="Enter token address"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-black text-white placeholder-white rounded-full py-4 pl-12 pr-12 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition border border-gray-600"
                  autoComplete="off"
                />

                {/* right search icon as submit button inside textbox */}
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/6 transition"
                >
                  <svg
                    className="text-neutral-200"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 21l-4.35-4.35"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="11"
                      cy="11"
                      r="6"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-3 text-sm text-neutral-400 text-center">
              Supports Ethereum chains only right now
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
