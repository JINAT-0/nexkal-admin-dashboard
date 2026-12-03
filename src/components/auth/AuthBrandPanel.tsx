import React from "react";

export function AuthBrandPanel() {
  return (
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
  );
}
