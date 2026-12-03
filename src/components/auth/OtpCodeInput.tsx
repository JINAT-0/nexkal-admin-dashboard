"use client";

import React, { useRef, useState } from "react";

interface OtpCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  length?: number;
  error?: string;
}

export function OtpCodeInput({
  value,
  onChange,
  onBlur,
  length = 6,
  error,
}: OtpCodeInputProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  const focusBox = (index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index));
    setFocusedIndex(clamped);
    inputRefs.current[clamped]?.focus();
  };

  const commitDigits = (nextDigits: string[]) => {
    onChange(nextDigits.join(""));
  };

  const handleChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      commitDigits(next);
      return;
    }

    if (cleaned.length === 2 && digits[index].length === 1) {
      const next = [...digits];
      next[index] = cleaned[0] === digits[index] ? cleaned[1] : cleaned[0];
      commitDigits(next);
      if (index < length - 1) {
        focusBox(index + 1);
      }
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      const start = cleaned.length >= length ? 0 : index;
      for (let i = 0; i < cleaned.length && start + i < length; i++) {
        next[start + i] = cleaned[i];
      }
      commitDigits(next);
      focusBox(Math.min(start + cleaned.length, length - 1));
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    commitDigits(next);

    if (index < length - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...digits];
      if (next[index]) {
        next[index] = "";
        commitDigits(next);
      } else if (index > 0) {
        next[index - 1] = "";
        commitDigits(next);
        focusBox(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusBox(index - 1);
    } else if (e.key === "ArrowRight" && index < length - 1) {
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

    const next = [...digits];
    const start = pasted.length >= length ? 0 : index;
    for (let i = 0; i < pasted.length && start + i < length; i++) {
      next[start + i] = pasted[i];
    }
    commitDigits(next);
    focusBox(Math.min(start + pasted.length, length - 1));
  };

  return (
    <div className="space-y-2">
      <div
        className="grid grid-cols-6 gap-2 sm:gap-2.5"
        role="group"
        aria-label={`${length}-digit verification code`}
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
              aria-label={`Digit ${index + 1} of ${length}`}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => {
                setFocusedIndex(null);
                onBlur?.();
              }}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={(e) => handlePaste(index, e)}
              className={`h-[52px] sm:h-[58px] w-full rounded-[12px] bg-white text-center text-[20px] sm:text-[22px] font-bold text-[#181C19] transition-all focus:outline-none ${
                error
                  ? "border-[1.5px] border-red-400 shadow-[0_0_0_3.5px_rgba(239,68,68,0.12)]"
                  : isActive
                  ? "border-[1.5px] border-[#25744E] shadow-[0_0_0_3.5px_rgba(37,116,78,0.14)]"
                  : "border border-[#E4E6E4] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#CFD4D0]"
              }`}
            />
          );
        })}
      </div>
      {error ? <p className="text-[12px] text-red-600">{error}</p> : null}
    </div>
  );
}
