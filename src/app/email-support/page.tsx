"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function EmailSupportPage() {
  const [secondsLeft, setSecondsLeft] = useState(42);
  const isCounting = secondsLeft > 0;

  useEffect(() => {
    if (!isCounting) return;

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isCounting]);

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(42);
  };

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

      {/* Right Column: Check Your Inbox Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 bg-[#FAF9F7]">
        <div className="w-full max-w-[388px] mx-auto">
          {/* Mail Icon Badge */}
          <div className="w-10 h-10 rounded-[11px] bg-[#ECF2EE] border border-[#E1EAE4] flex items-center justify-center mb-5">
            <svg
              aria-hidden="true"
              className="w-[18px] h-[18px] stroke-[#1D6744] fill-none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </div>

          {/* Heading & Description */}
          <div className="mb-6">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-normal">Check your </span>
              <span className="font-bold text-[#1D6744]">inbox</span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
              If{" "}
              <span className="font-semibold text-[#2E3430]">
                camille@nexkal.app
              </span>{" "}
              belongs to an admin, a reset link is on its way. Nothing arrived
              after 2 minutes? Check spam or try again.
            </p>
          </div>

          {/* Primary & Resend Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <a
              href="mailto:"
              className="flex-1 h-[46px] sm:h-[48px] px-6 rounded-full bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 active:scale-[0.99] text-white text-[13.5px] font-semibold tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)] transition-all flex items-center justify-center whitespace-nowrap"
            >
              Open email app
            </a>

            <button
              type="button"
              onClick={handleResend}
              disabled={secondsLeft > 0}
              className="h-[46px] sm:h-[48px] px-5 rounded-full border border-[#E4E6E4] bg-white text-[13px] font-medium text-[#555B57] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all flex items-center justify-center whitespace-nowrap disabled:cursor-default enabled:hover:border-[#CFD4D0] enabled:hover:text-[#1D6744] enabled:cursor-pointer"
            >
              {secondsLeft > 0
                ? `Resend · ${formatCountdown(secondsLeft)}`
                : "Resend"}
            </button>
          </div>

          {/* Back to Sign In Link */}
          <div className="mt-5">
            <Link
              href="/sign-in"
              className="inline-block text-[12.5px] font-semibold text-[#2E3430] hover:text-[#1D6744] transition-colors"
            >
              Back to sign in
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
