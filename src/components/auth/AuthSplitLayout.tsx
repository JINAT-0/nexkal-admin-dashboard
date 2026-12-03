import React from "react";
import { AuthBrandPanel } from "./AuthBrandPanel";

interface AuthSplitLayoutProps {
  maxWidthClassName?: string;
  children: React.ReactNode;
}

export function AuthSplitLayout({
  maxWidthClassName = "max-w-[388px]",
  children,
}: AuthSplitLayoutProps) {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF9F7] text-[#181C19] selection:bg-[#1D6744]/20 selection:text-[#1D6744] font-sans antialiased">
      <AuthBrandPanel />
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
        <div className={`w-full mx-auto ${maxWidthClassName}`}>{children}</div>
      </main>
    </div>
  );
}
