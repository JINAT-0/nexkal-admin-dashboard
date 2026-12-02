import Link from "next/link";
import type { AuthTheme } from "./AuthBrandPanel";

interface AuthBackLinkProps {
  href: string;
  label: string;
  theme?: AuthTheme;
}

const HOVER_CLASS: Record<AuthTheme, string> = {
  coral: "hover:text-[#E84E46]",
  emerald: "hover:text-[#1D6744]",
};

export function AuthBackLink({
  href,
  label,
  theme = "emerald",
}: AuthBackLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-[12.5px] text-[#8E938F] transition-colors mb-5 ${HOVER_CLASS[theme]}`}
    >
      <svg
        aria-hidden="true"
        className="w-3.5 h-3.5 stroke-current fill-none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}
