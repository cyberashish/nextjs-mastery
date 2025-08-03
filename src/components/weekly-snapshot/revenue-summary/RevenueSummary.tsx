"use client"
import { Card } from "@/components/ui/card";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useTheme } from "next-themes";

export default function RevenueSummary(){
  const {theme} = useTheme();
  const classOverviewDetails = [
    {
      id: "1",
      metric: "Total Revenue",
      value: "$2,340",
      bgClrCls: "text-green-600",
      icon: "mdi:cash-multiple", // stack of money
    },
    {
      id: "2",
      metric: "Avg / Class",
      value: "$106",
      bgClrCls: "text-blue-600",
      icon: "ri:bar-chart-grouped-line", // represents grouped data/class analytics
    },
    {
      id: "3",
      metric: "Top Class",
      value: "Vinyasa Flow",
      bgClrCls: "text-yellow-600",
      icon: "mdi:trophy-award", // trophy for top class
    },
    {
      id: "4",
      metric: "Top Class Value",
      value: "$480",
      bgClrCls: "text-yellow-600",
      icon: "icon-park-outline:ranking", // shows performance value
    },
    {
      id: "5",
      metric: "Top Client",
      value: "Julia",
      bgClrCls: "text-orange-500",
      icon: "ph:user-duotone", // highlights a top user
    },
    {
      id: "6",
      metric: "Avg Visits",
      value: "1.9",
      bgClrCls: "text-purple-600",
      icon: "material-symbols:bar-chart-rounded", // shows frequency/visit pattern
    },
  ];
  
    return (
        <>
            <Card className="custom-class-overview overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <h6 className="text-lg font-semibold text-dark">
          Revenue Summary
        </h6>
      </div>
        <div className="grid grid-cols-12 gap-2 gap-y-6">
          {
            classOverviewDetails.map((item) => (
              <div key={item.id} className="col-span-4 flex flex-col items-center gap-2.5">
              <div className="flex items-center flex-col gap-2">
                <Icon icon={item.icon} width={44} height={44} className={item.bgClrCls} />
                <h6 className="text-sm font-medium text-dark">{item.metric}</h6>
                <h5 className="text-[22px] font-semibold text-dark ps-1">{item.value}</h5>
              </div>
              
            </div>
            ))
          }

        </div>
    </Card>
        </>
    )
}