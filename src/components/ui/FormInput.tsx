import React from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import type { AuthTheme } from "../auth/AuthBrandPanel";

interface FormInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  theme?: AuthTheme;
  rightAdornment?: React.ReactNode;
}

const FOCUS_STYLES: Record<AuthTheme, string> = {
  coral:
    "border-zinc-200 focus:border-[#FFA39E] focus:ring-4 focus:ring-[#EE5249]/15",
  emerald:
    "border-[#E4E6E4] hover:border-[#CFD4D0] focus:border-[#5E9377] focus:shadow-[0_0_0_3.5px_rgba(37,116,78,0.12)]",
};

export function FormInput({
  id,
  label,
  registration,
  error,
  theme = "emerald",
  rightAdornment,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[12.5px] font-medium text-[#7A807C]"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          {...registration}
          {...props}
          className={`w-full h-[46px] px-4 rounded-[12px] border bg-white text-[14px] text-[#181C19] placeholder-[#9EA3A0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all focus:outline-none ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
              : FOCUS_STYLES[theme]
          } ${rightAdornment ? "pr-20" : ""} ${className}`}
        />
        {rightAdornment ? (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {rightAdornment}
          </div>
        ) : null}
      </div>
      {error ? <p className="text-[12px] text-red-600">{error}</p> : null}
    </div>
  );
}
