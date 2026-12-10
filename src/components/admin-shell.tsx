"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DateRangePopover, {
  type DateRangePreset,
} from "@/components/date-range-popover";

export type TimeRange = DateRangePreset;

interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  unread: boolean;
  icon: "sparkle" | "flag" | "alert" | "user" | "crown";
  badgeBg: string;
  badgeText: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "ai-budget-60",
    title: "AI budget passed 60%",
    subtitle: "€312 of €500 · day 8",
    time: "12 min",
    unread: true,
    icon: "sparkle",
    badgeBg: "bg-[#DCEEF2]",
    badgeText: "text-[#269EB1]",
  },
  {
    id: "food-reports-3",
    title: "3 new food reports",
    subtitle: "Coca-Cola Zero 33 cl",
    time: "1 h",
    unread: true,
    icon: "flag",
    badgeBg: "bg-[#DCECE2]",
    badgeText: "text-[#17593A]",
  },
  {
    id: "ai-provider-degraded",
    title: "AI provider degraded",
    subtitle: "Photo latency 6.2 s (p95)",
    time: "2 h",
    unread: false,
    icon: "alert",
    badgeBg: "bg-[#FCF4DF]",
    badgeText: "text-[#C89422]",
  },
  {
    id: "yanis-plan-limit",
    title: "Yanis B. changed a plan limit",
    subtitle: "Photo AI · Premium 100 → 80",
    time: "5 h",
    unread: false,
    icon: "user",
    badgeBg: "bg-[#F3F3EF]",
    badgeText: "text-[#7A807C]",
  },
  {
    id: "subs-recovered",
    title: "4 subscriptions recovered",
    subtitle: "Billing retry → active",
    time: "Yesterday",
    unread: false,
    icon: "crown",
    badgeBg: "bg-[#FCF4DF]",
    badgeText: "text-[#C89422]",
  },
];

type NavSectionItem = {
  id: string;
  label: string;
  icon:
    | "overview"
    | "users"
    | "subscriptions"
    | "plans"
    | "ai"
    | "food"
    | "reports"
    | "status"
    | "team"
    | "audit";
  badge?: string;
};

const NAV_SECTIONS: { title?: string; items: NavSectionItem[] }[] = [
  {
    items: [{ id: "overview", label: "Overview", icon: "overview" }],
  },
  {
    title: "PEOPLE & REVENUE",
    items: [
      { id: "users", label: "Users", icon: "users" },
      { id: "subscriptions", label: "Subscriptions", icon: "subscriptions" },
      { id: "plans", label: "Plans & pricing", icon: "plans" },
    ],
  },
  {
    title: "PRODUCT & CONTENT",
    items: [
      { id: "ai", label: "AI usage & cost", icon: "ai" },
      { id: "food", label: "Food database", icon: "food" },
      { id: "reports", label: "Food reports", icon: "reports", badge: "12" },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      { id: "status", label: "App status", icon: "status" },
      { id: "team", label: "Team & roles", icon: "team" },
      { id: "audit", label: "Audit log", icon: "audit" },
    ],
  },
];

function NavIcon({ icon }: { icon: NavSectionItem["icon"] }) {
  const cls = "w-[15px] h-[15px] shrink-0";
  switch (icon) {
    case "overview":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M8 17v-5" />
          <path d="M13 17V8" />
          <path d="M18 17v-9" />
        </svg>
      );
    case "users":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case "subscriptions":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 8 4 4 5-6 5 6 4-4-2 11H5L3 8Z" />
        </svg>
      );
    case "plans":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v3m6.36-.36-2.12 2.12M21 12h-3M6 12H3m2.64-6.36 2.12 2.12" />
          <path d="m8 19 8-8 2 2-8 8H8v-2Z" />
        </svg>
      );
    case "ai":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        </svg>
      );
    case "food":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "reports":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 21V4" />
          <path d="M4 5h12l-1.5 4L16 13H4" />
        </svg>
      );
    case "status":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="2" width="10" height="20" rx="2.5" />
          <path d="M11 18h2" />
        </svg>
      );
    case "team":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="7.5" cy="15.5" r="3.5" />
          <path d="m10.5 12.5 8.5-8.5" />
          <path d="m15 8 2 2" />
          <path d="m17.5 5.5 2 2" />
        </svg>
      );
    case "audit":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 6h12" />
          <path d="M8 12h12" />
          <path d="M8 18h12" />
          <path d="M4 6h.01" />
          <path d="M4 12h.01" />
          <path d="M4 18h.01" />
        </svg>
      );
  }
}

function NotificationIcon({ icon }: { icon: NotificationItem["icon"] }) {
  const cls = "w-3.5 h-3.5";
  switch (icon) {
    case "sparkle":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        </svg>
      );
    case "flag":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 21V4" />
          <path d="M4 5h12l-1.5 4L16 13H4" />
        </svg>
      );
    case "alert":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "user":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case "crown":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 8 4 4 5-6 5 6 4-4-2 11H5L3 8Z" />
        </svg>
      );
  }
}

interface AdminShellProps {
  children: React.ReactNode;
  brandHref?: string;
  timeRange?: TimeRange;
  onTimeRangeChange?: (range: TimeRange) => void;
  defaultNotificationsOpen?: boolean;
  defaultDateRangeOpen?: boolean;
  theme?: "green" | "coral";
}

export default function AdminShell({
  children,
  brandHref = "/dashboard-bar",
  timeRange: controlledRange,
  onTimeRangeChange,
  defaultNotificationsOpen = false,
  defaultDateRangeOpen = false,
  theme = "green",
}: AdminShellProps) {
  const isCoral = theme === "coral";
  const [activeNav, setActiveNav] = useState("overview");
  const [internalRange, setInternalRange] = useState<TimeRange>("Last 14 days");
  const [rangeMenuOpen, setRangeMenuOpen] = useState(defaultDateRangeOpen);
  const [notificationsOpen, setNotificationsOpen] = useState(
    defaultNotificationsOpen
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const rangeDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const hasUnread = notifications.some((item) => item.unread);

  const timeRange = controlledRange ?? internalRange;
  const setTimeRange = (range: TimeRange) => {
    setInternalRange(range);
    onTimeRangeChange?.(range);
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const markOneRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setRangeMenuOpen(false);
        setNotificationsOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        rangeDropdownRef.current &&
        !rangeDropdownRef.current.contains(e.target as Node)
      ) {
        setRangeMenuOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(e.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#EFEFE9] select-none">
      {/* Brand */}
      <div className="px-5 pt-5 pb-4 flex items-center justify-between">
        <Link href={brandHref} className="flex items-center gap-2.5 group">
          <div
            className={`w-8 h-8 rounded-[9px] flex items-center justify-center ${
              isCoral
                ? "bg-[linear-gradient(135deg,#F77068_0%,#EB4B44_100%)] shadow-[0_2px_8px_rgba(235,75,68,0.28)]"
                : "bg-[#16623F] shadow-[0_2px_6px_rgba(22,98,63,0.22)]"
            }`}
          >
            <span className="text-white font-bold text-[17px] leading-none">
              n
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-bold tracking-[-0.02em] text-[#181C19] leading-none">
              nexkal
            </span>
            <span className="text-[9px] font-semibold tracking-[0.14em] text-[#8E938F] uppercase mt-1 leading-none">
              SUPER ADMIN
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-[#7A807C] hover:bg-[#F5F5F1]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3.5 py-2 space-y-4">
        {NAV_SECTIONS.map((section, idx) => (
          <div key={section.title ?? `section-${idx}`}>
            {section.title ? (
              <p className="px-3 mb-1.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#9A9E99] uppercase">
                {section.title}
              </p>
            ) : null}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-[13px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-[#181C19] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-[#ECECE6]"
                          : "text-[#616662] hover:text-[#181C19] hover:bg-[#F6F6F2] font-medium border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={
                            isActive
                              ? isCoral
                                ? "text-[#E84E46]"
                                : "text-[#17593A]"
                              : "text-[#8E938F]"
                          }
                        >
                          <NavIcon icon={item.icon} />
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {item.badge ? (
                        <span
                          className={`px-1.5 py-0.5 min-w-[20px] rounded-full text-white text-[10px] font-semibold leading-none text-center tabular-nums ${
                            isCoral ? "bg-[#EB4B44]" : "bg-[#16623F]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Profile Footer */}
      <div className="p-3.5">
        <button
          type="button"
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-[14px] bg-white border border-[#ECECE6] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:bg-[#FAF9F6] transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-8 h-8 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                isCoral
                  ? "bg-[#E2EFE6] text-[#1D6744]"
                  : "bg-[#D8ECEF] text-[#216E7D]"
              }`}
            >
              CD
            </div>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[#181C19] truncate leading-tight">
                Camille D.
              </p>
              <p className="text-[11px] text-[#8E938F] truncate leading-tight mt-0.5">
                Owner · My account
              </p>
            </div>
          </div>
          <svg
            aria-hidden="true"
            className="w-4 h-4 text-[#9A9E99] shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="6" cy="12" r="1.4" />
            <circle cx="12" cy="12" r="1.4" />
            <circle cx="18" cy="12" r="1.4" />
          </svg>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#F6F6F2] text-[#181C19] flex font-sans antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[228px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[240px] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-5 sm:px-6 lg:px-7 py-5 lg:py-6">
        <div className="w-full space-y-[18px]">
          {/* Top Header */}
          <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-0.5">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden mt-1 p-2 rounded-xl bg-white border border-[#E7E7E1] text-[#181C19] shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <p className="text-[11.5px] font-medium text-[#8E938F]">
                  Sunday 8 November 2026
                </p>
                <h1 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#181C19] leading-tight mt-0.5">
                  Good afternoon,{" "}
                  <span className={isCoral ? "text-[#D9534B]" : "text-[#16623F]"}>
                    Camille
                  </span>
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Time Range Selector */}
              <div className="relative" ref={rangeDropdownRef}>
                <button
                  type="button"
                  aria-expanded={rangeMenuOpen}
                  onClick={() => {
                    setNotificationsOpen(false);
                    setRangeMenuOpen((prev) => !prev);
                  }}
                  className={`h-[36px] px-4 rounded-full border text-[12px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isCoral
                      ? "bg-[#FDF2F1] border-[#E89B96] text-[#B93E38] shadow-[0_2px_8px_rgba(235,75,68,0.16)] hover:bg-[#FCE8E6]"
                      : "bg-[#E6EFE9] border-[#3B7C59]/65 text-[#17593A] shadow-[0_2px_6px_rgba(23,89,58,0.12)] hover:bg-[#DCE9E0]"
                  }`}
                >
                  <span>{timeRange}</span>
                  <svg
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 ${
                      isCoral ? "text-[#B93E38]" : "text-[#17593A]"
                    }`}
                    viewBox="0 0 12 12"
                    fill="currentColor"
                  >
                    <path d="M3 4.5 6 8l3-3.5H3Z" />
                  </svg>
                </button>

                {rangeMenuOpen ? (
                  <div className="absolute left-0 sm:left-auto sm:right-0 mt-2.5 z-40">
                    <DateRangePopover
                      theme={theme}
                      selectedPreset={timeRange}
                      onApply={(preset) => {
                        setTimeRange(preset);
                        setRangeMenuOpen(false);
                      }}
                    />
                  </div>
                ) : null}
              </div>

              {/* Environment Pill */}
              {!isCoral ? (
                <div className="h-[32px] px-3 rounded-full bg-[#DCECE1] text-[#17593A] text-[12px] font-medium flex items-center gap-1.5 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1C7B4C]" />
                  <span>Production</span>
                </div>
              ) : null}

              {/* Search Input */}
              <div className="relative flex items-center">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-[#9A9E99] absolute left-3.5 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search users, foods..."
                  aria-label="Search users, foods"
                  className="h-[38px] w-[205px] sm:w-[235px] pl-9 pr-12 rounded-[12px] bg-white border border-[#E6E6E0] text-[12px] text-[#181C19] placeholder-[#9A9E99] shadow-[0_1px_2px_rgba(0,0,0,0.02)] focus:outline-none focus:border-[#9EC4B0] transition-colors"
                />
                <kbd className="pointer-events-none absolute right-2.5 px-1.5 py-0.5 rounded-[6px] bg-[#F8F8F5] border border-[#E5E5DF] text-[10px] font-medium text-[#8E938F]">
                  ⌘K
                </kbd>
              </div>

              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <button
                  type="button"
                  aria-label="Notifications"
                  aria-expanded={notificationsOpen}
                  onClick={() => setNotificationsOpen((prev) => !prev)}
                  className="relative w-[38px] h-[38px] rounded-full bg-white border border-[#E6E6E0] flex items-center justify-center text-[#3D423E] hover:text-[#181C19] shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    className="w-[17px] h-[17px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  {hasUnread ? (
                    <span
                      className={`absolute top-[7px] right-[8px] w-[6px] h-[6px] rounded-full ${
                        isCoral ? "bg-[#EB4B44]" : "bg-[#16623F]"
                      }`}
                    />
                  ) : null}
                </button>

                {notificationsOpen ? (
                  <div
                    role="dialog"
                    aria-label="Notifications"
                    className="absolute right-0 mt-2.5 w-[332px] sm:w-[348px] rounded-[18px] bg-white border border-[#EAEAE4] shadow-[0_18px_42px_rgba(24,28,25,0.12),0_4px_12px_rgba(0,0,0,0.04)] overflow-hidden z-40"
                  >
                    {/* Header */}
                    <div className="px-4 py-3 flex items-center justify-between border-b border-[#F1F1EC]">
                      <h2 className="text-[13.5px] font-semibold text-[#181C19]">
                        Notifications
                      </h2>
                      <button
                        type="button"
                        onClick={markAllRead}
                        className={`text-[11.5px] font-medium transition-colors cursor-pointer ${
                          isCoral
                            ? "text-[#D94436] hover:text-[#B93E38]"
                            : "text-[#16623F] hover:text-[#114A30]"
                        }`}
                      >
                        Mark all read
                      </button>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-[#F1F1EC]">
                      {notifications.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => markOneRead(item.id)}
                          className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            item.unread
                              ? "bg-[#EAF2EC] hover:bg-[#E3EDE6]"
                              : "bg-white hover:bg-[#FAF9F6]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-7 h-7 rounded-[9px] ${item.badgeBg} ${item.badgeText} flex items-center justify-center shrink-0`}
                            >
                              <NotificationIcon icon={item.icon} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[12.5px] font-semibold text-[#181C19] leading-snug truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#7A807C] leading-snug truncate mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <span className="text-[10.5px] text-[#8E938F] tabular-nums shrink-0 self-start mt-0.5">
                            {item.time}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-[#F1F1EC] bg-white">
                      <button
                        type="button"
                        onClick={() => setNotificationsOpen(false)}
                        className="w-full py-2.5 text-center text-[11.5px] font-medium text-[#7A807C] hover:text-[#181C19] transition-colors cursor-pointer"
                      >
                        Alert settings
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
