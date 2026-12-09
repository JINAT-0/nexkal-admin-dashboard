"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

function formatLockCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function SecurityWarningPage() {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 32);
  const isCounting = secondsLeft > 0;

  useEffect(() => {
    if (!isCounting) return;

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isCounting]);

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF9F7] text-[#181C19] selection:bg-[#1D6744]/20 selection:text-[#1D6744] font-sans antialiased">
      {/* Left Column: Forest Emerald Brand Panel */}
      <section className="relative w-full lg:w-[43.2%] min-h-[380px] sm:min-h-[420px] lg:min-h-screen bg-[linear-gradient(155deg,#2E8C5F_0%,#1D6744_50%,#11482E_100%)] flex flex-col justify-between p-8 sm:p-12 lg:p-14 xl:p-16 overflow-hidden text-white select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-24 w-[350px] h-[350px] sm:w-[390px] sm:h-[390px] rounded-full bg-white/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] sm:w-[520px] sm:h-[520px] rounded-full bg-white/[0.07]"
        />

        {/* Brand Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]">
            <span className="text-white font-bold text-[19px] leading-none">
              n
            </span>
          </div>
          <span className="text-white font-bold text-[22px] tracking-tight">
            nexkal
          </span>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mt-14 lg:mt-0 max-w-[440px]">
          <p className="text-[10.5px] font-semibold tracking-[0.22em] text-white/70 uppercase mb-3">
            SUPER ADMIN
          </p>
          <h1 className="text-[32px] sm:text-[38px] lg:text-[42px] xl:text-[44px] text-white tracking-[-0.02em] leading-[1.14] mb-4">
            <span className="block font-normal">Run the app.</span>
            <span className="block font-bold">Not the user&apos;s diary.</span>
          </h1>
          <p className="text-white/75 text-[13.5px] sm:text-[14px] leading-[1.55] max-w-[390px] font-normal">
            Subscriptions, AI cost, food data and support — without ever seeing
            what someone ate.
          </p>
        </div>
      </section>

      {/* Right Column: Security Warning Panel */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 bg-[#FAF9F7]">
        <div className="w-full max-w-[388px] mx-auto">
          {/* Lock Icon Badge */}
          <div className="w-10 h-10 rounded-[11px] bg-[#FCEAEA] border border-[#F5DDDD] flex items-center justify-center mb-5">
            <svg
              aria-hidden="true"
              className="w-[17px] h-[17px] stroke-[#C84B46] fill-none"
              viewBox="0 0 24 24"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>

          {/* Heading & Description */}
          <div className="mb-6">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-normal">Too many </span>
              <span className="font-bold text-[#1D6744]">attempts</span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.55]">
              For your security, sign-in is paused for this account. Try again
              in{" "}
              <span className="font-semibold text-[#2E3430]">
                {formatLockCountdown(secondsLeft)}
              </span>
              , or reset your password now. The Owner has been notified.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <Link
              href="/forgot-password"
              className="flex-1 h-[46px] sm:h-[48px] px-6 rounded-full bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 active:scale-[0.99] text-white text-[13.5px] font-semibold tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)] transition-all flex items-center justify-center whitespace-nowrap"
            >
              Reset password
            </Link>

            <Link
              href="/sign-in"
              className="h-[46px] sm:h-[48px] px-5 rounded-full border border-[#E4E6E4] bg-white text-[13px] font-medium text-[#2E3430] hover:border-[#CFD4D0] hover:text-[#1D6744] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all flex items-center justify-center whitespace-nowrap"
            >
              Back
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
