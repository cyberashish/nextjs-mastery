
import { Duration } from "./layouts/header/Duration";
import Banner from "@/components/weekly-snapshot/banner/Banner";
import WeeklyRevenueChart from "@/components/weekly-snapshot/weekly-revenue-chart/WeeklyRevenueChart";
import RevenueStackedBarChart from "@/components/weekly-snapshot/revenue-stacked-bar-chart/RevenueStackedBarChart";
import ClassOverview from "@/components/weekly-snapshot/class-overview/ClassOverview";
import RevenueSummary from "@/components/weekly-snapshot/revenue-summary/RevenueSummary";


export default function Home() {

  return (
    <>
     <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12">
        <Banner/>
      </div>
      <div className="lg:col-span-6 col-span-12">
        <ClassOverview/>
      </div>
      <div className="lg:col-span-6 col-span-12">
        <RevenueSummary/>
      </div>
      <div className="lg:col-span-6 col-span-12">
        <WeeklyRevenueChart/>
      </div>
            <div className="lg:col-span-6 col-span-12">
        <RevenueStackedBarChart/>
      </div>
     </div>

    </>
  );
}
