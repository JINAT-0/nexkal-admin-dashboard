"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AuthHeader } from "./AuthHeader";

interface EmailSupportPanelProps {
  email?: string;
  initialCountdownSeconds?: number;
}

function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function EmailSupportPanel({
  email = "camille@nexkal.app",
  initialCountdownSeconds = 42,
}: EmailSupportPanelProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialCountdownSeconds);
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
    setSecondsLeft(initialCountdownSeconds);
  };

  return (
    <div>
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
      <AuthHeader
        titlePrefix="Check your"
        titleHighlight="inbox"
        subtitle={
          <>
            If <span className="font-semibold text-[#2E3430]">{email}</span>{" "}
            belongs to an admin, a reset link is on its way. Nothing arrived
            after 2 minutes? Check spam or try again.
          </>
        }
        className="mb-6"
      />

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
  );
}
