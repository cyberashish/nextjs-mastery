"use client"
import { Card } from "@/components/ui/card";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useTheme } from "next-themes";

export default function ClassOverview(){
  const {theme} = useTheme();
  const classOverviewDetails = [
    {
      id: "1",
      metric: "Sessions Held",
      value: "20",
      bgClrCls: "text-success",
      icon:"ph:seal-check-fill"
    },
    {
      id: "2",
      metric: "Classes Cancelled",
      value: "1",
      bgClrCls: "text-error",
      icon:"ic:round-cancel"
    },
    {
      id: "3",
      metric: "Avg Attendance",
      value: "7.2",
      bgClrCls: "text-blue-500",
      icon:"fa-solid:users"
    },
    {
      id: "4",
      metric: "Total Attendance",
      value: "158",
      bgClrCls: "text-purple-500",
      icon:"mingcute:target-line"
    },
    {
      id: "6",
      metric: "Peak Time",
      value: "6:30 PM",
      bgClrCls: "text-orange-500",
      icon:"tabler:chart-area-line-filled"
    },
    {
      id: "7",
      metric: "Low Performer",
      value: "Yin",
      bgClrCls: "text-gray-500",
      icon:"solar:sleeping-square-bold"
    },
  ]
    return (
        <>
            <Card className="custom-class-overview overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <h6 className="text-lg font-semibold text-dark">
          Class Overview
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