"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

const CODE_LENGTH = 6;
const INITIAL_DIGITS = ["4", "8", "1", "9", "", ""];
const createEmptyDigits = () => Array<string>(CODE_LENGTH).fill("");

export default function VerificationCodeInputPanelPage() {
  const [digits, setDigits] = useState<string[]>(INITIAL_DIGITS);
  const [isDemoCode, setIsDemoCode] = useState<boolean>(true);
  const [focusedIndex, setFocusedIndex] = useState<number>(4);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const focusBox = (index: number) => {
    const clamped = Math.max(0, Math.min(CODE_LENGTH - 1, index));
    setFocusedIndex(clamped);
    inputRefs.current[clamped]?.focus();
  };

  const handleBoxFocus = (index: number) => {
    if (isDemoCode) {
      setDigits(createEmptyDigits());
      setIsDemoCode(false);
      setFocusedIndex(0);
      if (index !== 0) {
        inputRefs.current[0]?.focus();
      }
      return;
    }
    setFocusedIndex(index);
  };

  const handleChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    const baseDigits = isDemoCode ? createEmptyDigits() : digits;
    if (isDemoCode) {
      setIsDemoCode(false);
    }

    // Handle typing a single replacement digit when the box already holds one digit
    if (cleaned.length === 2 && baseDigits[index].length === 1) {
      const next = [...baseDigits];
      next[index] = cleaned[0] === baseDigits[index] ? cleaned[1] : cleaned[0];
      setDigits(next);
      if (index < CODE_LENGTH - 1) {
        focusBox(index + 1);
      }
      return;
    }

    // Handle multi-character input (e.g. mobile autofill / paste)
    if (cleaned.length > 1) {
      const next = [...baseDigits];
      const start = cleaned.length >= CODE_LENGTH ? 0 : index;
      for (let i = 0; i < cleaned.length && start + i < CODE_LENGTH; i++) {
        next[start + i] = cleaned[i];
      }
      setDigits(next);
      focusBox(Math.min(start + cleaned.length, CODE_LENGTH - 1));
      return;
    }

    const next = [...baseDigits];
    next[index] = cleaned;
    setDigits(next);

    if (index < CODE_LENGTH - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (isDemoCode) {
        setDigits(createEmptyDigits());
        setIsDemoCode(false);
        focusBox(0);
        return;
      }
      const next = [...digits];
      if (next[index]) {
        next[index] = "";
        setDigits(next);
      } else if (index > 0) {
        next[index - 1] = "";
        setDigits(next);
        focusBox(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusBox(index - 1);
    } else if (e.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      e.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (
    index: number,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    e.preventDefault();

    const baseDigits = isDemoCode ? createEmptyDigits() : digits;
    if (isDemoCode) {
      setIsDemoCode(false);
    }

    const next = [...baseDigits];
    const start = pasted.length >= CODE_LENGTH ? 0 : index;
    for (let i = 0; i < pasted.length && start + i < CODE_LENGTH; i++) {
      next[start + i] = pasted[i];
    }
    setDigits(next);
    focusBox(Math.min(start + pasted.length, CODE_LENGTH - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDigits(createEmptyDigits());
    setIsDemoCode(false);
    focusBox(0);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF9F7] text-[#181C19] selection:bg-[#1D6744]/20 selection:text-[#1D6744] font-sans antialiased">
      {/* Left Column: Forest Emerald Brand Panel */}
      <section className="relative w-full lg:w-[43.2%] min-h-[380px] sm:min-h-[420px] lg:min-h-screen bg-[linear-gradient(155deg,#2E8C5F_0%,#1D6744_50%,#11482E_100%)] flex flex-col justify-between p-8 sm:p-12 lg:p-14 xl:p-16 overflow-hidden text-white select-none">
        {/* Decorative translucent circular layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-24 w-[350px] h-[350px] sm:w-[390px] sm:h-[390px] rounded-full bg-white/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] sm:w-[520px] sm:h-[520px] rounded-full bg-white/[0.07]"
        />

        {/* Top: Logo */}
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

        {/* Bottom: Hero Copy */}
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

      {/* Right Column: Verification Code Input Panel */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-[376px] mx-auto">
          {/* Back Email Link */}
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-[#8E938F] hover:text-[#1D6744] transition-colors mb-5"
          >
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 stroke-current fill-none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>camille@nexkal.app</span>
          </Link>

          {/* Header */}
          <div className="mb-7">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-normal">Enter your </span>
              <span className="font-bold text-[#1D6744]">6-digit code</span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
              From your authenticator app. The code changes every 30 seconds.
            </p>
          </div>

          {/* 6-Digit Code Form */}
          <form onSubmit={handleSubmit}>
            <div
              className="grid grid-cols-6 gap-2 sm:gap-2.5"
              role="group"
              aria-label="6-digit verification code"
            >
              {digits.map((digit, index) => {
                const isActive = focusedIndex === index;
                return (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    value={digit}
                    aria-label={`Digit ${index + 1} of 6`}
                    onFocus={() => handleBoxFocus(index)}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={(e) => handlePaste(index, e)}
                    className={`h-[52px] sm:h-[58px] w-full rounded-[12px] bg-white text-center text-[20px] sm:text-[22px] font-bold text-[#181C19] transition-all focus:outline-none ${
                      isActive
                        ? "border-[1.5px] border-[#25744E] shadow-[0_0_0_3.5px_rgba(37,116,78,0.14)]"
                        : "border border-[#E4E6E4] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#CFD4D0]"
                    }`}
                  />
                );
              })}
            </div>

            {/* Verify & Sign In Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-6 h-[48px] sm:h-[50px] rounded-full bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 active:scale-[0.99] text-white text-[14px] font-semibold tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)] transition-all cursor-pointer flex items-center justify-center disabled:opacity-80"
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Verify & sign in"
              )}
            </button>
          </form>

          {/* Footer Helper Text */}
          <p className="mt-4.5 text-center text-[11.5px] sm:text-[12px] text-[#8A8F8B] leading-[1.6] max-w-[355px] mx-auto">
            Lost your device?{" "}
            <button
              type="button"
              className="font-semibold text-[#2E3430] hover:text-[#1D6744] transition-colors cursor-pointer"
            >
              Use a recovery code
            </button>{" "}
            · 5 wrong codes locks the account for 15 min
          </p>
        </div>
      </main>
    </div>
  );
}
