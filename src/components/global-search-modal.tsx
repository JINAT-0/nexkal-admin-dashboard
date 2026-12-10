"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface SearchUser {
  id: string;
  name: string;
  subtitle: string;
}

interface SearchFood {
  id: string;
  name: string;
  subtitle: string;
}

interface SearchRoute {
  id: string;
  label: string;
  navId: string;
}

const SEARCH_USERS: SearchUser[] = [
  {
    id: "user-marie",
    name: "Marie Laurent",
    subtitle: "marie.l@gmail.com · Premium · France",
  },
  {
    id: "user-marc",
    name: "Marc Lefèvre",
    subtitle: "marc.lefevre@orange.fr · Free · France",
  },
  {
    id: "user-lucas",
    name: "Lucas Martin",
    subtitle: "lucas.martin@gmail.com · Billing retry · Canada",
  },
  {
    id: "user-camille",
    name: "Camille Dupont",
    subtitle: "camille@nexkal.app · Owner · France",
  },
  {
    id: "user-yanis",
    name: "Yanis Benali",
    subtitle: "yanis.b@nexkal.app · Admin · France",
  },
];

const SEARCH_FOODS: SearchFood[] = [
  {
    id: "food-margherita",
    name: "Margherita pizza",
    subtitle: "CIQUAL · 238 kcal / 100 g",
  },
  {
    id: "food-mars",
    name: "Mars bar",
    subtitle: "Open Food Facts · 449 kcal / 100 g",
  },
  {
    id: "food-cola-zero",
    name: "Coca-Cola Zero 33 cl",
    subtitle: "Open Food Facts · 0 kcal / 100 ml",
  },
  {
    id: "food-yogurt",
    name: "Greek yogurt 0%",
    subtitle: "CIQUAL · 54 kcal / 100 g",
  },
];

const SEARCH_ROUTES: SearchRoute[] = [
  { id: "route-subscriptions", label: "Subscriptions", navId: "subscriptions" },
  { id: "route-users", label: "Users", navId: "users" },
  { id: "route-plans", label: "Plans & pricing", navId: "plans" },
  { id: "route-ai", label: "AI usage & cost", navId: "ai" },
  { id: "route-food", label: "Food database", navId: "food" },
  { id: "route-reports", label: "Food reports", navId: "reports" },
];

/** Highlights matching query substrings inside result titles. */
function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) {
    return <>{text}</>;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const matchIndex = lowerText.indexOf(lowerQuery);

  if (matchIndex === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, matchIndex);
  const match = text.slice(matchIndex, matchIndex + trimmed.length);
  const after = text.slice(matchIndex + trimmed.length);

  return (
    <>
      {before}
      <strong className="font-bold text-[#181C19]">{match}</strong>
      {after}
    </>
  );
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  onSelectNav?: (navId: string) => void;
}

/** Command-palette style global search modal triggered from the header search bar or ⌘K. */
export default function GlobalSearchModal({
  isOpen,
  query,
  onQueryChange,
  onClose,
  onSelectNav,
}: GlobalSearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedUsers = useMemo(() => {
    if (!normalizedQuery) return SEARCH_USERS.slice(0, 3);
    return SEARCH_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(normalizedQuery) ||
        u.subtitle.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedFoods = useMemo(() => {
    if (!normalizedQuery) return SEARCH_FOODS.slice(0, 2);
    return SEARCH_FOODS.filter(
      (f) =>
        f.name.toLowerCase().includes(normalizedQuery) ||
        f.subtitle.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchedRoutes = useMemo(() => {
    if (!normalizedQuery) return [SEARCH_ROUTES[0]];
    const filtered = SEARCH_ROUTES.filter((r) =>
      r.label.toLowerCase().includes(normalizedQuery)
    );
    return filtered.length > 0 ? filtered : [SEARCH_ROUTES[0]];
  }, [normalizedQuery]);

  const flatEntries = useMemo(
    () => [
      ...matchedUsers.map((u) => ({ key: u.id, navId: "users" })),
      ...matchedFoods.map((f) => ({ key: f.id, navId: "food" })),
      ...matchedRoutes.map((r) => ({ key: r.id, navId: r.navId })),
    ],
    [matchedUsers, matchedFoods, matchedRoutes]
  );

  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
      const len = inputRef.current?.value.length ?? 0;
      inputRef.current?.setSelectionRange(len, len);
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const clampedActiveIndex =
    flatEntries.length > 0 ? Math.min(activeIndex, flatEntries.length - 1) : -1;

  const handleSelectEntry = (navId: string) => {
    onSelectNav?.(navId);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }

    if (flatEntries.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatEntries.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + flatEntries.length) % flatEntries.length
      );
    } else if (e.key === "Enter" && clampedActiveIndex >= 0) {
      e.preventDefault();
      handleSelectEntry(flatEntries[clampedActiveIndex].navId);
    }
  };

  const foodOffset = matchedUsers.length;
  const routeOffset = matchedUsers.length + matchedFoods.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#181C19]/22 flex items-start justify-center pt-[76px] sm:pt-[96px] px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
        className="w-full max-w-[520px] rounded-[18px] bg-white border border-[#EAEAE4] shadow-[0_24px_60px_rgba(24,28,25,0.22),0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden"
      >
        {/* Search Bar Input */}
        <div className="h-[50px] px-4 flex items-center gap-3 border-b border-[#F1F1EC]">
          <svg
            aria-hidden="true"
            className="w-4 h-4 text-[#7A807C] shrink-0"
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
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search users, foods..."
            aria-label="Global search query"
            className="flex-1 bg-transparent text-[13.5px] text-[#181C19] placeholder-[#9A9E99] focus:outline-none"
          />

          <button
            type="button"
            onClick={onClose}
            className="px-2 py-0.5 rounded-[6px] bg-[#F8F8F5] border border-[#E6E6E0] text-[10.5px] font-medium text-[#8E938F] hover:text-[#181C19] transition-colors cursor-pointer"
          >
            esc
          </button>
        </div>

        {/* Results */}
        <div className="py-2 max-h-[65vh] overflow-y-auto">
          {matchedUsers.length === 0 && matchedFoods.length === 0 ? (
            <div className="px-4 py-6 text-center text-[12.5px] text-[#8E938F]">
              No matching users or foods for &ldquo;{query}&rdquo;
            </div>
          ) : null}

          {matchedUsers.length > 0 ? (
            <div className="pb-1">
              <p className="px-4 pt-1.5 pb-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#9A9E99] uppercase">
                USERS
              </p>
              <div className="px-2 space-y-0.5">
                {matchedUsers.map((user, idx) => {
                  const isActive = idx === clampedActiveIndex;
                  return (
                    <button
                      key={user.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelectEntry("users")}
                      className={`w-full px-2.5 py-2 rounded-[10px] flex items-center gap-3 text-left transition-colors cursor-pointer ${
                        isActive ? "bg-[#E8F1EB]" : "hover:bg-[#F7F7F3]"
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        className="w-[15px] h-[15px] text-[#8E938F] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M5 20a7 7 0 0 1 14 0" />
                      </svg>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-medium text-[#181C19] leading-snug truncate">
                          <HighlightMatch text={user.name} query={query} />
                        </p>
                        <p className="text-[11px] text-[#7A807C] leading-snug truncate mt-0.5">
                          {user.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {matchedFoods.length > 0 ? (
            <div className="pb-1">
              <p className="px-4 pt-2 pb-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#9A9E99] uppercase">
                FOODS
              </p>
              <div className="px-2 space-y-0.5">
                {matchedFoods.map((food, foodIdx) => {
                  const idx = foodOffset + foodIdx;
                  const isActive = idx === clampedActiveIndex;
                  return (
                    <button
                      key={food.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelectEntry("food")}
                      className={`w-full px-2.5 py-2 rounded-[10px] flex items-center gap-3 text-left transition-colors cursor-pointer ${
                        isActive ? "bg-[#E8F1EB]" : "hover:bg-[#F7F7F3]"
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        className="w-[15px] h-[15px] text-[#8E938F] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-medium text-[#181C19] leading-snug truncate">
                          <HighlightMatch text={food.name} query={query} />
                        </p>
                        <p className="text-[11px] text-[#7A807C] leading-snug truncate mt-0.5">
                          {food.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="pb-1">
            <p className="px-4 pt-2 pb-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#9A9E99] uppercase">
              GO TO
            </p>
            <div className="px-2 space-y-0.5">
              {matchedRoutes.map((route, routeIdx) => {
                const idx = routeOffset + routeIdx;
                const isActive = idx === clampedActiveIndex;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelectEntry(route.navId)}
                    className={`w-full px-2.5 py-2 rounded-[10px] flex items-center gap-3 text-left transition-colors cursor-pointer ${
                      isActive ? "bg-[#E8F1EB]" : "hover:bg-[#F7F7F3]"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      className="w-[15px] h-[15px] text-[#8E938F] shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3 8 4 4 5-6 5 6 4-4-2 11H5L3 8Z" />
                    </svg>
                    <span className="text-[12.5px] font-medium text-[#181C19]">
                      {route.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Hint Bar */}
        <div className="px-4 py-2.5 border-t border-[#F1F1EC] bg-[#FCFBF9] flex flex-wrap items-center gap-4 text-[10.5px] text-[#8E938F] select-none">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>Search by email, name, user ID or food</span>
        </div>
      </div>
    </div>
  );
}
