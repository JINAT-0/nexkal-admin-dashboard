import React from "react";

export type AuthTheme = "coral" | "emerald";

interface AuthBrandPanelProps {
  theme?: AuthTheme;
}

const THEME_STYLES: Record<
  AuthTheme,
  {
    sectionClass: string;
    circleTopClass: string;
    circleBottomClass: string;
    headlineFirstLineClass: string;
    subtitleClass: string;
  }
> = {
  coral: {
    sectionClass:
      "lg:w-[44%] xl:w-[42%] min-h-[420px] bg-gradient-to-b from-[#F57067] via-[#EE5851] to-[#EA4B44] p-8 sm:p-12 lg:p-16 xl:p-20",
    circleTopClass: "-top-16 -right-20 w-[420px] h-[420px] bg-white/[0.12] blur-[0.5px]",
    circleBottomClass: "-bottom-28 -left-20 w-[540px] h-[540px] bg-white/[0.12]",
    headlineFirstLineClass: "font-bold",
    subtitleClass: "text-white/80 text-[14.5px] sm:text-[15px] leading-relaxed max-w-[420px]",
  },
  emerald: {
    sectionClass:
      "lg:w-[43.2%] min-h-[380px] sm:min-h-[420px] bg-[linear-gradient(155deg,#2E8C5F_0%,#1D6744_50%,#11482E_100%)] p-8 sm:p-12 lg:p-14 xl:p-16",
    circleTopClass:
      "-top-14 -right-24 w-[350px] h-[350px] sm:w-[390px] sm:h-[390px] bg-white/[0.08]",
    circleBottomClass:
      "-bottom-32 -left-24 w-[480px] h-[480px] sm:w-[520px] sm:h-[520px] bg-white/[0.07]",
    headlineFirstLineClass: "font-normal",
    subtitleClass:
      "text-white/75 text-[13.5px] sm:text-[14px] leading-[1.55] max-w-[390px] font-normal",
  },
};

export function AuthBrandPanel({ theme = "emerald" }: AuthBrandPanelProps) {
  const styles = THEME_STYLES[theme];

  return (
    <section
      className={`relative w-full lg:min-h-screen flex flex-col justify-between overflow-hidden text-white select-none ${styles.sectionClass}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full ${styles.circleTopClass}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full ${styles.circleBottomClass}`}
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
          <span className={`block ${styles.headlineFirstLineClass}`}>
            Run the app.
          </span>
          <span className="block font-bold">Not the user&apos;s diary.</span>
        </h1>
        <p className={styles.subtitleClass}>
          Subscriptions, AI cost, food data and support — without ever seeing
          what someone ate.
        </p>
      </div>
    </section>
  );
}
