"use client";

import React, { useState } from "react";

export default function UserInvitationPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedCharter, setAcceptedCharter] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }

    if (!password) {
      setError("Password is required.");
      return;
    }

    if (!acceptedCharter) {
      setError("Please accept the admin charter to continue.");
      return;
    }

    console.log({ firstName, lastName, password, acceptedCharter });
    setError("");
    setFirstName("");
    setLastName("");
    setPassword("");
    setAcceptedCharter(false);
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

      {/* Right Column: User Invitation Form */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16 bg-[#FAF9F7]">
        <div className="w-full max-w-[388px] mx-auto">
          {/* Invite Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#DCF5F9] text-[#146D7E] text-[11px] font-semibold mb-4">
            Invited by Camille D. · Support role
          </div>

          {/* Heading & Subtitle */}
          <div className="mb-6">
            <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
              <span className="font-normal">Join the </span>
              <span className="font-bold text-[#1D6744]">Nexkal admin</span>
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
              julien@nexkal.app · link valid until 10 Nov, 14:20
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="first-name"
                  className="block text-[12.5px] font-medium text-[#7A807C]"
                >
                  First name
                </label>
                <input
                  id="first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Julien"
                  className="w-full h-[46px] px-4 rounded-[12px] border border-[#E4E6E4] hover:border-[#CFD4D0] bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none focus:border-[#5E9377] focus:shadow-[0_0_0_3.5px_rgba(37,116,78,0.12)]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="last-name"
                  className="block text-[12.5px] font-medium text-[#7A807C]"
                >
                  Last name
                </label>
                <input
                  id="last-name"
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Roche"
                  className="w-full h-[46px] px-4 rounded-[12px] border border-[#E4E6E4] hover:border-[#CFD4D0] bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none focus:border-[#5E9377] focus:shadow-[0_0_0_3.5px_rgba(37,116,78,0.12)]"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5 mt-4">
              <label
                htmlFor="password"
                className="block text-[12.5px] font-medium text-[#7A807C]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="••••••••••••"
                  className="w-full h-[46px] px-4 pr-16 rounded-[12px] border border-[#E4E6E4] hover:border-[#CFD4D0] bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none focus:border-[#5E9377] focus:shadow-[0_0_0_3.5px_rgba(37,116,78,0.12)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[12.5px] font-medium text-[#7A807C] hover:text-[#1D6744] transition-colors cursor-pointer select-none"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Admin Charter Checkbox */}
            <label className="mt-4 flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedCharter}
                onChange={(e) => {
                  setAcceptedCharter(e.target.checked);
                  if (error) setError("");
                }}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 w-4 h-4 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors ${
                  acceptedCharter
                    ? "bg-[#1D6744] border-[#1D6744]"
                    : "bg-white border-[#CFD4D0]"
                }`}
              >
                {acceptedCharter ? (
                  <svg
                    className="w-2.5 h-2.5 stroke-white fill-none"
                    viewBox="0 0 24 24"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : null}
              </span>
              <span className="text-[11.5px] sm:text-[12px] text-[#5A605C] leading-[1.45]">
                I&apos;ll keep user data confidential and only access it for
                support (admin charter)
              </span>
            </label>

            {error ? (
              <p className="mt-2.5 text-[12px] text-red-600">{error}</p>
            ) : null}

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full mt-5 h-[48px] sm:h-[50px] px-4 rounded-full bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 active:scale-[0.99] text-white text-[14px] font-semibold tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)] transition-all cursor-pointer flex items-center justify-center"
            >
              Continue · set up 2FA
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}