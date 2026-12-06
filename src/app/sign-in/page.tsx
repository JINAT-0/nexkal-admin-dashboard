"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    if (!email.trim()) {
      setEmailError("Work email is required");
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid work email");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required");
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (hasError) return;

    console.log({ email, password });
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F8F9FA] text-zinc-900 selection:bg-[#EB4B44]/20 selection:text-[#EB4B44] font-sans antialiased">
      {/* Left Column: Coral Brand Panel */}
      <section className="relative w-full lg:w-[44%] xl:w-[42%] min-h-[420px] lg:min-h-screen bg-gradient-to-b from-[#F57067] via-[#EE5851] to-[#EA4B44] flex flex-col justify-between p-8 sm:p-12 lg:p-16 xl:p-20 overflow-hidden text-white select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-20 w-[420px] h-[420px] rounded-full bg-white/[0.12] blur-[0.5px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 w-[540px] h-[540px] rounded-full bg-white/[0.12]"
        />

        {/* Brand Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] bg-white/20 backdrop-blur-md flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]">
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
            <span className="block font-bold">Run the app.</span>
            <span className="block font-bold">Not the user&apos;s diary.</span>
          </h1>
          <p className="text-white/80 text-[14.5px] sm:text-[15px] leading-relaxed max-w-[420px]">
            Subscriptions, AI cost, food data and support — without ever seeing
            what someone ate.
          </p>
        </div>
      </section>

      {/* Right Column: Sign In Form */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16 bg-[#F8F9FA]">
        <div className="w-full max-w-[390px] mx-auto">
          <div className="mb-7">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-bold">Sign in to </span>
              <span className="font-bold text-[#E84E46]">admin</span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
              Restricted to the Nexkal team. Every action is logged.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Work Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="work-email"
                className="block text-[12.5px] font-medium text-[#7A807C]"
              >
                Work email
              </label>
              <input
                id="work-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                placeholder="camille@nexkal.app"
                className={`w-full h-[46px] px-4 rounded-[12px] border bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none ${
                  emailError
                    ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
                    : "border-zinc-200 focus:border-[#FFA39E] focus:ring-4 focus:ring-[#EE5249]/15"
                }`}
              />
              {emailError ? (
                <p className="text-[12px] text-red-600">{emailError}</p>
              ) : null}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-[12.5px] font-medium text-[#7A807C]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError("");
                  }}
                  placeholder="••••••••"
                  className={`w-full h-[46px] px-4 pr-20 rounded-[12px] border bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none ${
                    passwordError
                      ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
                      : "border-zinc-200 focus:border-[#FFA39E] focus:ring-4 focus:ring-[#EE5249]/15"
                  }`}
                />
                <Link
                  href="/forgot-password"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-medium text-zinc-400 hover:text-[#EB4B44] transition-colors select-none"
                >
                  Forgot?
                </Link>
              </div>
              {passwordError ? (
                <p className="text-[12px] text-red-600">{passwordError}</p>
              ) : null}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-2 h-[48px] sm:h-[50px] px-4 rounded-2xl bg-gradient-to-r from-[#FF665E] to-[#EB4A44] hover:from-[#FF554C] hover:to-[#E13B35] text-white text-[14px] font-semibold tracking-[0.01em] shadow-[0_8px_20px_rgba(235,74,68,0.32)] hover:shadow-[0_10px_24px_rgba(235,74,68,0.42)] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center"
            >
              Continue
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-8 flex items-center justify-center gap-2 text-zinc-400 text-[12px] font-normal">
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 stroke-zinc-400 fill-none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 21.5 7.5 21.5 16.5 12 22 2.5 16.5 2.5 7.5 12 2" />
            </svg>
            <span>Two-step verification is required for every admin</span>
          </div>
        </div>
      </main>
    </div>
  );
}
