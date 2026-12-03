import React from "react";
import type { AuthTheme } from "./AuthBrandPanel";

interface AuthHeaderProps {
  titlePrefix: string;
  titleHighlight: string;
  subtitle?: React.ReactNode;
  theme?: AuthTheme;
  prefixBold?: boolean;
  className?: string;
}

const HIGHLIGHT_COLOR: Record<AuthTheme, string> = {
  coral: "text-[#E84E46]",
  emerald: "text-[#1D6744]",
};

export function AuthHeader({
  titlePrefix,
  titleHighlight,
  subtitle,
  theme = "emerald",
  prefixBold = false,
  className = "mb-6",
}: AuthHeaderProps) {
  return (
    <div className={className}>
      <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
        <span className={prefixBold ? "font-bold" : "font-normal"}>
          {titlePrefix}{" "}
        </span>
        <span className={`font-bold ${HIGHLIGHT_COLOR[theme]}`}>
          {titleHighlight}
        </span>
      </h2>
      {subtitle ? (
        <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.5]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
