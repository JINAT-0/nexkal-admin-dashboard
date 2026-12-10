import DashboardOverview from "@/components/dashboard-overview";

export default function GlobalSearchPage() {
  return (
    <DashboardOverview
      brandHref="/global-search"
      defaultSearchOpen
      defaultSearchQuery="mar"
    />
  );
}
