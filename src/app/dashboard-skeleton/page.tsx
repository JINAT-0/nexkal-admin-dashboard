"use client";

import React from "react";
import AdminShell from "@/components/admin-shell";

const KPI_SKELETON_ITEMS = [0, 1, 2, 3];

const BAR_SKELETON_HEIGHTS = [34, 54, 46, 68, 58, 79, 64, 87, 76, 96];

const ATTENTION_SKELETON_ROWS = [0, 1, 2, 3];

const SHIMMER_SURFACE =
  "bg-[linear-gradient(90deg,#ECEBE4_0%,#F6F5F0_55%,#EAE9E2_100%)] animate-pulse";

export default function DashboardSkeletonPage() {
  return (
    <AdminShell brandHref="/dashboard-skeleton">
      {/* Top KPI Skeleton Strip */}
      <section
        aria-label="Loading key metrics"
        className="bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] px-6 py-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8"
      >
        {KPI_SKELETON_ITEMS.map((item) => (
          <div key={item} className="flex flex-col">
            <div className={`h-[10px] w-[54%] rounded-full ${SHIMMER_SURFACE}`} />
            <div
              className={`h-[28px] w-[82%] rounded-[10px] mt-2.5 ${SHIMMER_SURFACE}`}
            />
            <div
              className={`h-[9px] w-[42%] rounded-full mt-3 ${SHIMMER_SURFACE}`}
            />
          </div>
        ))}
      </section>

      {/* Middle Row: Bar Chart Skeleton + Needs Attention Skeleton */}
      <section
        aria-label="Loading dashboard panels"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4"
      >
        {/* Left Chart Skeleton Card */}
        <div className="lg:col-span-8 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-6">
          <div className="h-[265px] grid grid-cols-10 items-end gap-2.5 sm:gap-3.5 pt-4">
            {BAR_SKELETON_HEIGHTS.map((height, index) => (
              <div
                key={`bar-skeleton-${index}`}
                className={`w-full rounded-[8px] ${SHIMMER_SURFACE}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        {/* Right List Skeleton Card */}
        <div className="lg:col-span-4 bg-white rounded-[18px] border border-[#EAEAE4] shadow-[0_2px_8px_rgba(0,0,0,0.025)] p-5 flex flex-col justify-between gap-4">
          {ATTENTION_SKELETON_ROWS.map((row) => (
            <div key={row} className="flex items-center gap-3.5 py-1">
              <div
                className={`w-9 h-9 rounded-[10px] shrink-0 ${SHIMMER_SURFACE}`}
              />
              <div className="flex-1 space-y-2">
                <div
                  className={`h-[11px] w-[84%] rounded-full ${SHIMMER_SURFACE}`}
                />
                <div
                  className={`h-[9px] w-[54%] rounded-full ${SHIMMER_SURFACE}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
