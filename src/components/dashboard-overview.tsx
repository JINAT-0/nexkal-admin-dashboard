"use client";

import React, { useState } from "react";
import AdminShell, { type TimeRange } from "@/components/admin-shell";

interface DailySignupPoint {
  day: string;
  dateLabel: string;
  signups: number;
  premiumScaled: number;
  premiumActual: number;
}

const CHART_DATA_BY_RANGE: Partial<Record<TimeRange, DailySignupPoint[]>> = {
  Today: [
    { day: "8", dateLabel: "Nov 8", signups: 755, premiumScaled: 498, premiumActual: 83 },
  ],
  "Last 14 days": [
    { day: "26", dateLabel: "Oct 26", signups: 410, premiumScaled: 222, premiumActual: 37 },
    { day: "27", dateLabel: "Oct 27", signups: 375, premiumScaled: 180, premiumActual: 30 },
    { day: "28", dateLabel: "Oct 28", signups: 450, premiumScaled: 258, premiumActual: 43 },
    { day: "29", dateLabel: "Oct 29", signups: 505, premiumScaled: 306, premiumActual: 51 },
    { day: "30", dateLabel: "Oct 30", signups: 465, premiumScaled: 240, premiumActual: 40 },
    { day: "31", dateLabel: "Oct 31", signups: 615, premiumScaled: 390, premiumActual: 65 },
    { day: "1", dateLabel: "Nov 1", signups: 570, premiumScaled: 342, premiumActual: 57 },
    { day: "2", dateLabel: "Nov 2", signups: 535, premiumScaled: 288, premiumActual: 48 },
    { day: "3", dateLabel: "Nov 3", signups: 605, premiumScaled: 360, premiumActual: 60 },
    { day: "4", dateLabel: "Nov 4", signups: 660, premiumScaled: 408, premiumActual: 68 },
    { day: "5", dateLabel: "Nov 5", signups: 695, premiumScaled: 438, premiumActual: 73 },
    { day: "6", dateLabel: "Nov 6", signups: 650, premiumScaled: 372, premiumActual: 62 },
    { day: "7", dateLabel: "Nov 7", signups: 715, premiumScaled: 468, premiumActual: 78 },
    { day: "8", dateLabel: "Nov 8", signups: 755, premiumScaled: 498, premiumActual: 83 },
  ],
  "Last 7 days": [
    { day: "2", dateLabel: "Nov 2", signups: 535, premiumScaled: 288, premiumActual: 48 },
    { day: "3", dateLabel: "Nov 3", signups: 605, premiumScaled: 360, premiumActual: 60 },
    { day: "4", dateLabel: "Nov 4", signups: 660, premiumScaled: 408, premiumActual: 68 },
    { day: "5", dateLabel: "Nov 5", signups: 695, premiumScaled: 438, premiumActual: 73 },
    { day: "6", dateLabel: "Nov 6", signups: 650, premiumScaled: 372, premiumActual: 62 },
    { day: "7", dateLabel: "Nov 7", signups: 715, premiumScaled: 468, premiumActual: 78 },
    { day: "8", dateLabel: "Nov 8", signups: 755, premiumScaled: 498, premiumActual: 83 },
  ],
  "Last 30 days": [
    { day: "12", dateLabel: "Oct 12", signups: 310, premiumScaled: 150, premiumActual: 25 },
    { day: "14", dateLabel: "Oct 14", signups: 345, premiumScaled: 174, premiumActual: 29 },
    { day: "16", dateLabel: "Oct 16", signups: 360, premiumScaled: 192, premiumActual: 32 },
    { day: "18", dateLabel: "Oct 18", signups: 390, premiumScaled: 210, premiumActual: 35 },
    { day: "20", dateLabel: "Oct 20", signups: 380, premiumScaled: 198, premiumActual: 33 },
    { day: "22", dateLabel: "Oct 22", signups: 425, premiumScaled: 228, premiumActual: 38 },
    { day: "24", dateLabel: "Oct 24", signups: 440, premiumScaled: 246, premiumActual: 41 },
    { day: "26", dateLabel: "Oct 26", signups: 410, premiumScaled: 222, premiumActual: 37 },
    { day: "28", dateLabel: "Oct 28", signups: 450, premiumScaled: 258, premiumActual: 43 },
    { day: "30", dateLabel: "Oct 30", signups: 465, premiumScaled: 240, premiumActual: 40 },
    { day: "2", dateLabel: "Nov 2", signups: 535, premiumScaled: 288, premiumActual: 48 },
    { day: "4", dateLabel: "Nov 4", signups: 660, premiumScaled: 408, premiumActual: 68 },
    { day: "6", dateLabel: "Nov 6", signups: 650, premiumScaled: 372, premiumActual: 62 },
    { day: "8", dateLabel: "Nov 8", signups: 755, premiumScaled: 498, premiumActual: 83 },
  ],
  "This month": [
    { day: "1", dateLabel: "Nov 1", signups: 570, premiumScaled: 342, premiumActual: 57 },
    { day: "2", dateLabel: "Nov 2", signups: 535, premiumScaled: 288, premiumActual: 48 },
    { day: "3", dateLabel: "Nov 3", signups: 605, premiumScaled: 360, premiumActual: 60 },
    { day: "4", dateLabel: "Nov 4", signups: 660, premiumScaled: 408, premiumActual: 68 },
    { day: "5", dateLabel: "Nov 5", signups: 695, premiumScaled: 438, premiumActual: 73 },
    { day: "6", dateLabel: "Nov 6", signups: 650, premiumScaled: 372, premiumActual: 62 },
    { day: "7", dateLabel: "Nov 7", signups: 715, premiumScaled: 468, premiumActual: 78 },
    { day: "8", dateLabel: "Nov 8", signups: 755, premiumScaled: 498, premiumActual: 83 },
  ],
};

interface KpiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaSuffix: string;
  deltaTone: "positive" | "negative";
  sparkTone: "cyan" | "green";
  coralSparkTone: "mint" | "coral" | "violet";
  sparkPoints: string;
}

const KPI_METRICS: KpiMetric[] = [
  {
    id: "mau",
    label: "Monthly active users",
    value: "9,860",
    delta: "6.2%",
    deltaSuffix: "vs Oct",
    deltaTone: "positive",
    sparkTone: "cyan",
    coralSparkTone: "mint",
    sparkPoints: "0,24 14,22 28,19 42,16 56,12 70,7 84,2",
  },
  {
    id: "premium",
    label: "Premium subscribers",
    value: "1,312",
    delta: "84",
    deltaSuffix: "this month · 13.3% of MAU",
    deltaTone: "positive",
    sparkTone: "green",
    coralSparkTone: "coral",
    sparkPoints: "0,24 14,21 28,18 42,14 56,10 70,6 84,2",
  },
  {
    id: "mrr",
    label: "MRR (net of store fees)",
    value: "€8,240",
    delta: "€520",
    deltaSuffix: "vs Oct",
    deltaTone: "positive",
    sparkTone: "green",
    coralSparkTone: "coral",
    sparkPoints: "0,24 14,21 28,17 42,14 56,10 70,6 84,2",
  },
  {
    id: "ai-cost",
    label: "AI cost · month to date",
    value: "€312",
    delta: "9%",
    deltaSuffix: "€0.03 per active user",
    deltaTone: "negative",
    sparkTone: "cyan",
    coralSparkTone: "violet",
    sparkPoints: "0,24 14,21 28,18 42,14 56,10 70,6 84,2",
  },
];

interface AttentionItem {
  id: string;
  title: string;
  subtitle: string;
  badgeBg: string;
  badgeText: string;
  coralBadgeBg: string;
  coralBadgeText: string;
  icon: "flag" | "crown" | "sparkle" | "alert";
}

const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: "food-reports",
    title: "12 food reports waiting",
    subtitle: "Oldest 2 days · 4 about the same food",
    badgeBg: "bg-[#E9F3EC]",
    badgeText: "text-[#17593A]",
    coralBadgeBg: "bg-[#FDECE9]",
    coralBadgeText: "text-[#D94436]",
    icon: "flag",
  },
  {
    id: "billing-retry",
    title: "23 subscriptions in billing retry",
    subtitle: "Store is retrying payment · grace 16 days",
    badgeBg: "bg-[#FCF4DF]",
    badgeText: "text-[#C58E1E]",
    coralBadgeBg: "bg-[#FCF4DF]",
    coralBadgeText: "text-[#C58E1E]",
    icon: "crown",
  },
  {
    id: "ai-budget",
    title: "AI cost at 62% of €500 budget",
    subtitle: "Day 8 of 30 · on track for €1,170",
    badgeBg: "bg-[#E8F6F8]",
    badgeText: "text-[#299BB0]",
    coralBadgeBg: "bg-[#EFEBFB]",
    coralBadgeText: "text-[#8472D9]",
    icon: "sparkle",
  },
  {
    id: "health-connect",
    title: "Health Connect sync errors ↑",
    subtitle: "41 failed syncs today · Android 15",
    badgeBg: "bg-[#E9F3EC]",
    badgeText: "text-[#17593A]",
    coralBadgeBg: "bg-[#FDECE9]",
    coralBadgeText: "text-[#D94436]",
    icon: "alert",
  },
];

interface CountryRow {
  name: string;
  accounts: string;
  premium: string;
  percent: number;
  barColor: string;
  coralBarColor: string;
}

const COUNTRY_ROWS: CountryRow[] = [
  {
    name: "France",
    accounts: "9,240",
    premium: "702 Premium",
    percent: 100,
    barColor: "bg-[#17593A]",
    coralBarColor: "bg-[#FB6B64]",
  },
  {
    name: "Belgium",
    accounts: "3,680",
    premium: "248 Premium",
    percent: 40,
    barColor: "bg-[#4AA378]",
    coralBarColor: "bg-[#F58B7E]",
  },
  {
    name: "Switzerland",
    accounts: "2,410",
    premium: "196 Premium",
    percent: 26,
    barColor: "bg-[#3CB3C5]",
    coralBarColor: "bg-[#73C89E]",
  },
  {
    name: "Canada (QC)",
    accounts: "2,120",
    premium: "118 Premium",
    percent: 23,
    barColor: "bg-[#3CB3C5]",
    coralBarColor: "bg-[#9B8CE0]",
  },
  {
    name: "Luxembourg",
    accounts: "970",
    premium: "48 Premium",
    percent: 10.5,
    barColor: "bg-[#F0C24B]",
    coralBarColor: "bg-[#EEB63F]",
  },
];

interface LoggingMethodRow {
  label: string;
  percent: number;
  barColor: string;
  coralBarColor: string;
}

const LOGGING_METHODS: LoggingMethodRow[] = [
  {
    label: "Search",
    percent: 58,
    barColor: "bg-[#36B5C8]",
    coralBarColor: "bg-[#6EC99B]",
  },
  {
    label: "Photo AI",
    percent: 24,
    barColor: "bg-[#17593A]",
    coralBarColor: "bg-[#FA5A54]",
  },
  {
    label: "Describe (text AI)",
    percent: 11,
    barColor: "bg-[#4AA378]",
    coralBarColor: "bg-[#9B8CE0]",
  },
  {
    label: "Favourites & recent",
    percent: 7,
    barColor: "bg-[#F0C24B]",
    coralBarColor: "bg-[#EEB63F]",
  },
];

function AttentionIcon({ icon }: { icon: AttentionItem["icon"] }) {
  const cls = "w-[15px] h-[15px]";
  switch (icon) {
    case "flag":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 21V4" />
          <path d="M4 5h12l-1.5 4L16 13H4" />
        </svg>
      );
    case "crown":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 8 4 4 5-6 5 6 4-4-2 11H5L3 8Z" />
        </svg>
      );
    case "sparkle":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        </svg>
      );
    case "alert":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
  }
}

const SPARK_COLORS = {
  cyan: "#26B5C8",
  green: "#17593A",
  mint: "#53B786",
  coral: "#EE5A52",
  violet: "#9383E0",
} as const;

function Sparkline({
  points,
  tone,
  id,
}: {
  points: string;
  tone: keyof typeof SPARK_COLORS;
  id: string;
}) {
  const strokeColor = SPARK_COLORS[tone];
  const areaPoints = `${points} 84,26 0,26`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 84 26"
      className="w-[82px] h-[26px] shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#spark-${id})`} />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

interface DashboardOverviewProps {
  brandHref?: string;
  defaultNotificationsOpen?: boolean;
  defaultDateRangeOpen?: boolean;
  theme?: "green" | "coral";
}

export default function DashboardOverview({
  brandHref = "/dashboard-bar",
  defaultNotificationsOpen = false,
  defaultDateRangeOpen = false,
  theme = "green",
}: DashboardOverviewProps) {
  const isCoral = theme === "coral";
  const [timeRange, setTimeRange] = useState<TimeRange>("Last 14 days");
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  const chartData =
    CHART_DATA_BY_RANGE[timeRange] ?? CHART_DATA_BY_RANGE["Last 14 days"]!;
  const maxChartY = 800;

  return (
    <AdminShell
      brandHref={brandHref}
      timeRange={timeRange}
      onTimeRangeChange={setTimeRange}
      defaultNotificationsOpen={defaultNotificationsOpen}
      defaultDateRangeOpen={defaultDateRangeOpen}
      theme={theme}
    >
      {/* Top KPI Row */}
      <section
        aria-label="Key metrics"
        className="bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] py-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F0F0EC]"
      >
        {KPI_METRICS.map((kpi) => (
          <div key={kpi.id} className="px-5 py-1 flex flex-col justify-between">
            <p className="text-[11.5px] font-medium text-[#7A807C]">
              {kpi.label}
            </p>

            <div className="mt-2 flex items-end justify-between gap-3">
              <span className="text-[26px] font-bold tracking-[-0.025em] text-[#181C19] leading-none tabular-nums">
                {kpi.value}
              </span>
              <Sparkline
                id={`${theme}-${kpi.id}`}
                points={kpi.sparkPoints}
                tone={isCoral ? kpi.coralSparkTone : kpi.sparkTone}
              />
            </div>

            <p className="mt-2.5 text-[11px] flex items-center gap-1 leading-none">
              <span
                className={`font-semibold inline-flex items-center gap-0.5 ${
                  kpi.deltaTone === "positive"
                    ? isCoral
                      ? "text-[#2B8A5B]"
                      : "text-[#17593A]"
                    : "text-[#D94436]"
                }`}
              >
                <span className="text-[8px]">▲</span>
                {kpi.delta}
              </span>
              <span className="text-[#8E938F]">{kpi.deltaSuffix}</span>
            </p>
          </div>
        ))}
      </section>

      {/* Middle Row: Bar Chart + Needs Attention */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Bar Chart Card */}
        <div className="lg:col-span-8 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#181C19]">
              Sign-ups &amp; Premium starts
            </h2>

            <div className="flex items-center gap-4 text-[11.5px] text-[#7A807C]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-[3px] ${
                    isCoral ? "bg-[#BBE5CD]" : "bg-[#6FD4DF]"
                  }`}
                />
                <span>Sign-ups</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-[3px] ${
                    isCoral ? "bg-[#FA5A54]" : "bg-[#17593A]"
                  }`}
                />
                <span>Premium starts (×6)</span>
              </span>
            </div>
          </div>

          {/* Chart Plot Area */}
          <div className="relative flex-1 min-h-[240px] flex flex-col justify-end pt-2">
            <div className="relative h-[205px] flex">
              {/* Y Axis Labels */}
              <div className="w-8 pr-2 flex flex-col justify-between text-right text-[10.5px] text-[#9A9E99] tabular-nums select-none pb-[1px]">
                <span>800</span>
                <span>400</span>
                <span>0</span>
              </div>

              {/* Grid & Bars */}
              <div className="relative flex-1 flex flex-col justify-between">
                {/* Horizontal Grid Lines */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                  <div className="border-t border-[#F3F3EF]" />
                  <div className="border-t border-[#F3F3EF]" />
                  <div className="border-t border-[#EFEFEA]" />
                </div>

                {/* Bar Columns */}
                <div
                  className="relative z-10 h-full grid items-end gap-1.5 sm:gap-2.5 px-1 sm:px-2"
                  style={{
                    gridTemplateColumns: `repeat(${chartData.length}, minmax(0, 1fr))`,
                  }}
                >
                  {chartData.map((point, index) => {
                    const signupHeight = (point.signups / maxChartY) * 100;
                    const premiumHeight =
                      (point.premiumScaled / maxChartY) * 100;
                    const isHovered = hoveredBarIndex === index;

                    return (
                      <div
                        key={`${point.dateLabel}-${index}`}
                        onMouseEnter={() => setHoveredBarIndex(index)}
                        onMouseLeave={() => setHoveredBarIndex(null)}
                        className="relative h-full flex items-end justify-center gap-[3px] sm:gap-1 group cursor-pointer"
                      >
                        {isHovered ? (
                          <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-[#181C19] text-white px-2.5 py-1.5 text-[10.5px] shadow-lg">
                            <p className="font-semibold text-white/95">
                              {point.dateLabel}
                            </p>
                            <p className="text-[#8CE4EE]">
                              Sign-ups: {point.signups}
                            </p>
                            <p className="text-[#8AD1AB]">
                              Premium: {point.premiumActual} (×6 ={" "}
                              {point.premiumScaled})
                            </p>
                          </div>
                        ) : null}

                        <div
                          className={`w-[42%] max-w-[16px] rounded-t-[4px] rounded-b-[2px] transition-all duration-200 ${
                            isCoral
                              ? "bg-[#BBE5CD] group-hover:bg-[#A4D9BC]"
                              : "bg-[#6FD4DF] group-hover:bg-[#58C8D5]"
                          }`}
                          style={{ height: `${signupHeight}%` }}
                        />
                        <div
                          className={`w-[42%] max-w-[16px] rounded-t-[4px] rounded-b-[2px] transition-all duration-200 ${
                            isCoral
                              ? "bg-[#FA5A54] group-hover:bg-[#EB4842]"
                              : "bg-[#17593A] group-hover:bg-[#1E6E48]"
                          }`}
                          style={{ height: `${premiumHeight}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* X Axis Labels */}
            <div className="flex mt-2.5">
              <div className="w-8 shrink-0" />
              <div
                className="flex-1 grid gap-1.5 sm:gap-2.5 px-1 sm:px-2 text-center text-[10.5px] text-[#9A9E99] tabular-nums select-none"
                style={{
                  gridTemplateColumns: `repeat(${chartData.length}, minmax(0, 1fr))`,
                }}
              >
                {chartData.map((point, index) => (
                  <span key={`x-${point.dateLabel}-${index}`}>{point.day}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Needs Attention Card */}
        <div className="lg:col-span-4 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#181C19]">
              Needs attention
            </h2>
            <span className="w-5 h-5 rounded-full bg-[#FDECE9] text-[#D94436] text-[11px] font-semibold flex items-center justify-center tabular-nums">
              {ATTENTION_ITEMS.length}
            </span>
          </div>

          <div className="divide-y divide-[#F3F3EE] flex-1 flex flex-col justify-between">
            {ATTENTION_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-[10px] ${
                      isCoral ? item.coralBadgeBg : item.badgeBg
                    } ${
                      isCoral ? item.coralBadgeText : item.badgeText
                    } flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    <AttentionIcon icon={item.icon} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[12.5px] font-semibold text-[#181C19] transition-colors leading-snug ${
                        isCoral
                          ? "group-hover:text-[#D94436]"
                          : "group-hover:text-[#16623F]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#8E938F] mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-[#C2C5BF] group-hover:text-[#7A807C] group-hover:translate-x-0.5 transition-all shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Row: Users by country + How people log */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Users by Country */}
        <div className="lg:col-span-7 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#181C19]">
              Users by country
            </h2>
            <span className="text-[11.5px] text-[#8E938F] tabular-nums">
              18,420 accounts · 5 countries
            </span>
          </div>

          <div className="space-y-3.5">
            {COUNTRY_ROWS.map((country) => (
              <div
                key={country.name}
                className="grid grid-cols-[95px_1fr_auto] sm:grid-cols-[108px_1fr_138px] items-center gap-3"
              >
                <span className="text-[12.5px] font-medium text-[#353A36] truncate">
                  {country.name}
                </span>

                <div className="w-full h-[7px] rounded-full bg-transparent overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isCoral ? country.coralBarColor : country.barColor
                    }`}
                    style={{ width: `${country.percent}%` }}
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 text-[12px] tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#181C19]">
                    {country.accounts}
                  </span>
                  <span className="text-[11px] text-[#8E938F] w-[72px] text-right">
                    {country.premium}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How People Log */}
        <div className="lg:col-span-5 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#181C19] mb-4">
              How people log
            </h2>

            <div className="space-y-3">
              {LOGGING_METHODS.map((method) => (
                <div key={method.label}>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium text-[#353A36]">
                      {method.label}
                    </span>
                    <span className="font-semibold text-[#181C19] tabular-nums">
                      {method.percent}%
                    </span>
                  </div>
                  <div className="w-full h-[5px] rounded-full bg-[#EFEFEA] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isCoral ? method.coralBarColor : method.barColor
                      }`}
                      style={{ width: `${method.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[#8E938F] mt-4 pt-1">
            Manual paths cost nothing in AI.
          </p>
        </div>
      </section>
    </AdminShell>
  );
}
