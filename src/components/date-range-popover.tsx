"use client";

import React, { useMemo, useState } from "react";

export type DateRangePreset =
  | "Today"
  | "Last 7 days"
  | "Last 14 days"
  | "Last 30 days"
  | "This month"
  | "Last 3 months"
  | "Custom range";

const PRESETS: DateRangePreset[] = [
  "Today",
  "Last 7 days",
  "Last 14 days",
  "Last 30 days",
  "This month",
  "Last 3 months",
  "Custom range",
];

// Reference anchor date shown across the dashboard ("Sunday 8 November 2026").
const ANCHOR_DATE = new Date(2026, 10, 8);

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function formatShortDate(date: Date): string {
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]}`;
}

function getRangeForPreset(preset: DateRangePreset): {
  start: Date;
  end: Date;
  comparison: string;
} {
  switch (preset) {
    case "Today":
      return {
        start: ANCHOR_DATE,
        end: ANCHOR_DATE,
        comparison: "compared with yesterday",
      };
    case "Last 7 days":
      return {
        start: addDays(ANCHOR_DATE, -6),
        end: ANCHOR_DATE,
        comparison: "compared with previous 7 days",
      };
    case "Last 14 days":
      return {
        start: addDays(ANCHOR_DATE, -13),
        end: ANCHOR_DATE,
        comparison: "compared with previous 14 days",
      };
    case "Last 30 days":
      return {
        start: addDays(ANCHOR_DATE, -29),
        end: ANCHOR_DATE,
        comparison: "compared with previous 30 days",
      };
    case "This month":
      return {
        start: new Date(2026, 10, 1),
        end: ANCHOR_DATE,
        comparison: "compared with October",
      };
    case "Last 3 months":
      return {
        start: addDays(ANCHOR_DATE, -89),
        end: ANCHOR_DATE,
        comparison: "compared with previous 3 months",
      };
    case "Custom range":
      return {
        start: addDays(ANCHOR_DATE, -13),
        end: ANCHOR_DATE,
        comparison: "compared with previous period",
      };
  }
}

interface DateRangePopoverProps {
  selectedPreset: DateRangePreset;
  onApply: (preset: DateRangePreset) => void;
  theme?: "green" | "coral";
}

/** Two-pane date range selector popover with preset shortcuts and an interactive calendar. */
export default function DateRangePopover({
  selectedPreset,
  onApply,
  theme = "green",
}: DateRangePopoverProps) {
  const isCoral = theme === "coral";
  const initialRange = getRangeForPreset(selectedPreset);
  const [draftPreset, setDraftPreset] =
    useState<DateRangePreset>(selectedPreset);
  const [draftStart, setDraftStart] = useState<Date>(initialRange.start);
  const [draftEnd, setDraftEnd] = useState<Date>(initialRange.end);
  const [awaitingEnd, setAwaitingEnd] = useState(false);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(10); // November (0-indexed)

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Monday = 0 ... Sunday = 6
    const leadingEmpty = (firstOfMonth.getDay() + 6) % 7;

    const cells: (Date | null)[] = Array.from(
      { length: leadingEmpty },
      () => null
    );
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(viewYear, viewMonth, day));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handlePresetClick = (preset: DateRangePreset) => {
    setDraftPreset(preset);
    setAwaitingEnd(false);
    const nextRange = getRangeForPreset(preset);
    setDraftStart(nextRange.start);
    setDraftEnd(nextRange.end);
    setViewYear(nextRange.end.getFullYear());
    setViewMonth(nextRange.end.getMonth());
  };

  const handleDayClick = (clickedDate: Date) => {
    setDraftPreset("Custom range");
    if (!awaitingEnd) {
      setDraftStart(clickedDate);
      setDraftEnd(clickedDate);
      setAwaitingEnd(true);
      return;
    }

    if (startOfDay(clickedDate) < startOfDay(draftStart)) {
      setDraftEnd(draftStart);
      setDraftStart(clickedDate);
    } else {
      setDraftEnd(clickedDate);
    }
    setAwaitingEnd(false);
  };

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const startMs = startOfDay(draftStart);
  const endMs = startOfDay(draftEnd);
  const comparisonText = getRangeForPreset(draftPreset).comparison;

  const summaryLabel =
    startMs === endMs
      ? `${formatShortDate(draftStart)} · ${comparisonText}`
      : `${formatShortDate(draftStart)} – ${formatShortDate(draftEnd)} · ${comparisonText}`;

  return (
    <div
      role="dialog"
      aria-label="Select date range"
      className="w-[460px] sm:w-[532px] max-w-[calc(100vw-2rem)] rounded-[18px] bg-white border border-[#EAEAE4] shadow-[0_20px_50px_rgba(24,28,25,0.14),0_4px_14px_rgba(0,0,0,0.05)] overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Presets Column */}
        <div className="w-full sm:w-[168px] p-3 border-b sm:border-b-0 sm:border-r border-[#F1F1EC] grid grid-cols-2 sm:grid-cols-1 gap-1">
          {PRESETS.map((preset) => {
            const isSelected = draftPreset === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`w-full px-2.5 py-2 rounded-[9px] flex items-center gap-2 text-left text-[12px] transition-colors cursor-pointer ${
                  isSelected
                    ? isCoral
                      ? "bg-[#FDF2F0] text-[#181C19] font-medium"
                      : "bg-[#E8F1EB] text-[#181C19] font-medium"
                    : "text-[#4D524E] hover:bg-[#F7F7F3] font-normal"
                }`}
              >
                <svg
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isSelected
                      ? isCoral
                        ? "text-[#EB4B44]"
                        : "text-[#16623F]"
                      : "text-[#9A9E99]"
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2.5" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span className="truncate">{preset}</span>
              </button>
            );
          })}
        </div>

        {/* Calendar Column */}
        <div className="flex-1 px-5 py-4 flex flex-col justify-between">
          <div>
            {/* Month Header */}
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={goToPrevMonth}
                aria-label="Previous month"
                className="w-6 h-6 rounded-md flex items-center justify-center text-[#7A807C] hover:text-[#181C19] hover:bg-[#F5F5F1] transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <span className="text-[12.5px] font-semibold text-[#181C19]">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>

              <button
                type="button"
                onClick={goToNextMonth}
                aria-label="Next month"
                className="w-6 h-6 rounded-md flex items-center justify-center text-[#7A807C] hover:text-[#181C19] hover:bg-[#F5F5F1] transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 text-center text-[10px] font-medium text-[#9A9E99] mb-1.5 select-none">
              {WEEKDAYS.map((day, i) => (
                <span key={`${day}-${i}`} className="py-1">
                  {day}
                </span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-y-1.5 gap-x-1.5 text-center">
              {calendarDays.map((dateCell, idx) => {
                if (!dateCell) {
                  return <div key={`empty-${idx}`} className="h-[32px]" />;
                }

                const cellMs = startOfDay(dateCell);
                const isEnd = cellMs === endMs;
                const isStart = cellMs === startMs;
                const isInRange = cellMs >= startMs && cellMs <= endMs;

                return (
                  <button
                    key={cellMs}
                    type="button"
                    onClick={() => handleDayClick(dateCell)}
                    className={`h-[32px] rounded-[9px] text-[11.5px] tabular-nums transition-all cursor-pointer flex items-center justify-center ${
                      isEnd
                        ? isCoral
                          ? "bg-[linear-gradient(180deg,#FF675F_0%,#EB4A44_100%)] text-white font-semibold shadow-[0_4px_12px_rgba(235,74,68,0.34)]"
                          : "bg-[#16623F] text-white font-semibold shadow-[0_4px_10px_rgba(22,98,63,0.28)]"
                        : isStart || isInRange
                        ? isCoral
                          ? "bg-[#FDF2F0] text-[#D64B44] font-medium hover:bg-[#FCE6E3]"
                          : "bg-[#EAF2EC] text-[#17593A] font-medium hover:bg-[#DFECE3]"
                        : "text-[#4D524E] hover:bg-[#F5F5F1]"
                    }`}
                  >
                    {dateCell.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="pt-3.5 mt-3.5 border-t border-[#F1F1EC] flex items-center justify-between gap-4">
            <span className="text-[10.5px] text-[#7A807C] leading-tight whitespace-nowrap">
              {summaryLabel}
            </span>
            <button
              type="button"
              onClick={() => onApply(draftPreset)}
              className={`h-[34px] px-5 rounded-full text-white text-[12px] font-semibold transition-all cursor-pointer shrink-0 hover:brightness-105 active:scale-[0.98] ${
                isCoral
                  ? "bg-[linear-gradient(180deg,#FF675F_0%,#EB4A44_100%)] shadow-[0_6px_16px_rgba(235,74,68,0.35)]"
                  : "bg-[linear-gradient(180deg,#2C855A_0%,#145235_100%)] shadow-[0_6px_14px_rgba(20,82,53,0.28)]"
              }`}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
