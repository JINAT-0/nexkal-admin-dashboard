import React from "react";

interface AuthHeaderProps {
  titlePrefix: string;
  titleHighlight: string;
  subtitle?: React.ReactNode;
  className?: string;
}

export function AuthHeader({
  titlePrefix,
  titleHighlight,
  subtitle,
  className = "mb-6",
}: AuthHeaderProps) {
  return (
    <div className={className}>
      <h2 className="text-[28px] sm:text-[31px] tracking-[-0.02em] leading-[1.18] text-[#181C19]">
        <span className="font-normal">{titlePrefix} </span>
        <span className="font-bold text-[#1D6744]">{titleHighlight}</span>
      </h2>
      {subtitle ? (
        <p className="text-[13px] sm:text-[13.5px] text-[#7A807C] mt-2 leading-[1.55]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
