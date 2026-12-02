import React from "react";
import type { AuthTheme } from "../auth/AuthBrandPanel";

interface SubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  theme?: AuthTheme;
  shape?: "rounded" | "pill";
  isSubmitting?: boolean;
  children: React.ReactNode;
}

const BUTTON_THEME: Record<AuthTheme, string> = {
  coral:
    "bg-gradient-to-r from-[#FF665E] to-[#EB4A44] hover:from-[#FF554C] hover:to-[#E13B35] shadow-[0_8px_20px_rgba(235,74,68,0.32)] hover:shadow-[0_10px_24px_rgba(235,74,68,0.42)]",
  emerald:
    "bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] hover:brightness-105 shadow-[0_10px_24px_-4px_rgba(20,82,53,0.48)]",
};

const SHAPE_CLASS: Record<"rounded" | "pill", string> = {
  rounded: "rounded-2xl",
  pill: "rounded-full",
};

export function SubmitButton({
  theme = "emerald",
  shape = "pill",
  isSubmitting = false,
  children,
  className = "",
  disabled,
  ...props
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || isSubmitting}
      className={`w-full h-[48px] sm:h-[50px] px-4 text-white text-[14px] font-semibold tracking-[0.01em] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center disabled:opacity-80 ${BUTTON_THEME[theme]} ${SHAPE_CLASS[shape]} ${className}`}
      {...props}
    >
      {isSubmitting ? (
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
}
