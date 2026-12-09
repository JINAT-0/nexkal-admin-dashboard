"use client";

import React, { useState } from "react";

export default function QrVerificationPage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleCodeChange = (rawValue: string) => {
    const digits = rawValue.replace(/\D/g, "").slice(0, 6);
    const formatted =
      digits.length > 3 ? `${digits.slice(0, 3)} ${digits.slice(3)}` : digits;
    setCode(formatted);
    if (error) setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = code.replace(/\D/g, "");

    if (digitsOnly.length !== 6) {
      setError("Enter the 6-digit verification code.");
      return;
    }

    console.log({ code: digitsOnly });
    setError("");
    setCode("");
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

      {/* Right Column: QR Verification Form */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 bg-[#FAF9F7]">
        <div className="w-full max-w-[388px] mx-auto">
          {/* Step Indicator */}
          <p className="text-[11.5px] font-medium text-[#8E938F] mb-2">
            Step 2 of 2
          </p>

          {/* Heading & Subtitle */}
          <div className="mb-5">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-normal">Set up </span>
              <span className="font-bold text-[#1D6744]">
                two-step sign-in
              </span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
              Scan with Google Authenticator, 1Password or Authy, then type the
              6-digit code.
            </p>
          </div>

          {/* QR Code & Manual Key Row */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-[124px] h-[124px] sm:w-[132px] sm:h-[132px] p-3 rounded-[14px] bg-white border border-[#EBECEB] shadow-[0_1px_3px_rgba(0,0,0,0.04)] shrink-0 flex items-center justify-center">
              <svg
                aria-label="2FA QR code"
                role="img"
                viewBox="0 0 21 21"
                className="w-full h-full fill-[#112D21]"
                shapeRendering="crispEdges"
              >
                {/* Top-left finder */}
                <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2z" />
                {/* Top-right finder */}
                <path d="M14 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2z" />
                {/* Bottom-left finder */}
                <path d="M0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z" />
                {/* Timing & data modules */}
                <rect x="8" y="0" width="1" height="1" />
                <rect x="10" y="0" width="2" height="1" />
                <rect x="9" y="1" width="1" height="2" />
                <rect x="11" y="2" width="1" height="2" />
                <rect x="8" y="3" width="1" height="1" />
                <rect x="10" y="4" width="2" height="1" />
                <rect x="8" y="5" width="1" height="2" />
                <rect x="12" y="5" width="1" height="1" />
                <rect x="10" y="6" width="1" height="1" />
                <rect x="0" y="8" width="2" height="1" />
                <rect x="3" y="8" width="2" height="1" />
                <rect x="6" y="8" width="1" height="2" />
                <rect x="8" y="8" width="3" height="1" />
                <rect x="12" y="8" width="2" height="1" />
                <rect x="15" y="8" width="1" height="2" />
                <rect x="18" y="8" width="2" height="1" />
                <rect x="1" y="9" width="1" height="2" />
                <rect x="4" y="10" width="2" height="1" />
                <rect x="9" y="10" width="2" height="2" />
                <rect x="13" y="10" width="2" height="1" />
                <rect x="17" y="10" width="3" height="1" />
                <rect x="0" y="11" width="1" height="2" />
                <rect x="2" y="11" width="2" height="1" />
                <rect x="7" y="11" width="1" height="2" />
                <rect x="12" y="11" width="1" height="2" />
                <rect x="16" y="11" width="2" height="2" />
                <rect x="19" y="12" width="2" height="1" />
                <rect x="4" y="12" width="2" height="1" />
                <rect x="8" y="13" width="2" height="1" />
                <rect x="11" y="13" width="1" height="2" />
                <rect x="14" y="13" width="2" height="1" />
                <rect x="8" y="15" width="1" height="2" />
                <rect x="10" y="14" width="1" height="2" />
                <rect x="13" y="15" width="2" height="2" />
                <rect x="16" y="14" width="2" height="1" />
                <rect x="19" y="15" width="2" height="2" />
                <rect x="9" y="17" width="2" height="1" />
                <rect x="12" y="17" width="1" height="2" />
                <rect x="15" y="18" width="2" height="1" />
                <rect x="18" y="18" width="1" height="2" />
                <rect x="8" y="19" width="2" height="2" />
                <rect x="11" y="20" width="3" height="1" />
                <rect x="16" y="20" width="2" height="1" />
                <rect x="20" y="19" width="1" height="2" />
              </svg>
            </div>

            <div className="text-[12px] text-[#7A807C] leading-[1.5]">
              <p>Can&apos;t scan?</p>
              <p>Enter this key:</p>
              <p className="mt-1.5 font-bold text-[#181C19] tracking-[0.02em]">
                JBSW Y3DP EHPK 3PXP
              </p>
            </div>
          </div>

          {/* 6-Digit Code Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <div className="space-y-1.5">
              <label
                htmlFor="totp-code"
                className="block text-[12.5px] font-medium text-[#7A807C]"
              >
                6-digit code
              </label>
              <input
                id="totp-code"
                type="text"
                inputMode="numeric"
                value={code}
                onChange={(e) => handleCodeChange(e.target.value)}
                placeholder="481 920"
                className={`w-full h-[46px] px-4 rounded-[12px] border bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
                    : "border-[#E4E6E4] hover:border-[#CFD4D0] focus:border-[#5E9377] focus:shadow-[0_0_0_3.5px_rgba(37,116,78,0.12)]"
                }`}
              />
              {error ? (
                <p className="text-[12px] text-red-600">{error}</p>
              ) : null}
            </div>

            <button
              type="submit"
              className="w-full mt-4 h-[48px] sm:h-[50px] px-4 rounded-full bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 active:scale-[0.99] text-white text-[14px] font-semibold tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)] transition-all cursor-pointer flex items-center justify-center"
            >
              Verify &amp; finish
            </button>
          </form>

          {/* Bottom Helper Text */}
          <p className="mt-3.5 text-center text-[11.5px] text-[#8E938F] leading-[1.5]">
            You&apos;ll then see 10 recovery codes — save them somewhere safe.
          </p>
        </div>
      </main>
    </div>
  );
}
