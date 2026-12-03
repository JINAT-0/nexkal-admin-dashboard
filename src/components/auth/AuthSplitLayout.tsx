import React from "react";
import { AuthBrandPanel, type AuthTheme } from "./AuthBrandPanel";

interface AuthSplitLayoutProps {
  theme?: AuthTheme;
  maxWidthClassName?: string;
  children: React.ReactNode;
}

const LAYOUT_THEME: Record<
  AuthTheme,
  {
    wrapperClass: string;
    mainClass: string;
  }
> = {
  coral: {
    wrapperClass:
      "bg-[#F8F9FA] text-zinc-900 selection:bg-[#EB4B44]/20 selection:text-[#EB4B44]",
    mainClass: "p-6 sm:p-10 lg:p-16 bg-[#F8F9FA]",
  },
  emerald: {
    wrapperClass:
      "bg-[#FAF9F7] text-[#181C19] selection:bg-[#1D6744]/20 selection:text-[#1D6744]",
    mainClass: "px-6 py-12 sm:px-10 lg:px-16 bg-[#FAF9F7]",
  },
};

export function AuthSplitLayout({
  theme = "emerald",
  maxWidthClassName = "max-w-[376px]",
  children,
}: AuthSplitLayoutProps) {
  const styles = LAYOUT_THEME[theme];

  return (
    <div
      className={`min-h-screen w-full flex flex-col lg:flex-row font-sans antialiased ${styles.wrapperClass}`}
    >
      <AuthBrandPanel theme={theme} />
      <main
        className={`flex-1 flex items-center justify-center ${styles.mainClass}`}
      >
        <div className={`w-full mx-auto ${maxWidthClassName}`}>{children}</div>
      </main>
    </div>
  );
}
