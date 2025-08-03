"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@radix-ui/react-dropdown-menu";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useTheme } from "next-themes";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const RevenueAttendanceChart = () => {
  const { theme } = useTheme();

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const revenueData = [320, 420, 360, 290, 310, 460, 180];
  const attendanceData = [22, 30, 27, 21, 25, 31, 9];

  const chartOptions: ApexOptions = {
    chart: {
      type: "area", // overall type as area
      height: 350,
      toolbar: { show: false },
    },
    stroke: {
      width: [3, 2],
      curve: "smooth",
      dashArray: [0, 0],
    },
    fill: {
      type: ["solid", "gradient"], // first is line, second is gradient area
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.4,
        inverseColors: true,
        opacityFrom: 0.6,
        opacityTo: 0.05,
        stops: [0, 90, 100],
      },
    },
    dataLabels: { enabled: false },
    markers: {
      size: 3,
    },
    colors: ["#4ade80", "#60a5fa"], // green (revenue), blue (attendance)
    xaxis: {
      categories: weekDays,
      title: {
        text: "Day of Week",
        style: {
          color: `${theme === "light" ? 'var(--color-dark)' : '#ffffff99'}`,
          fontFamily: "inherit",
          fontWeight: 600,
          fontSize: "14px",
        },
      },
      labels: {
        style: {
          fontSize: '12px',
          fontFamily: 'inherit',
          fontWeight: 400,
          colors: `${theme === "light" ? 'var(--color-muted)' : '#ffffff'}`,
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: [
      {
        title: {
          text: "Revenue ($)",
          style: {
            color: `${theme === "light" ? 'var(--color-dark)' : '#ffffff99'}`,
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: "12px",
          },
        },
        labels: {
          style: {
            fontSize: '12px',
            fontFamily: 'inherit',
            fontWeight: 400,
            colors: `${theme === "light" ? 'var(--color-muted)' : '#ffffff'}`,
          },
        },
      },
      {
        opposite: true,
        show:false,
        title: {
          text: "Attendance",
          style: {
            color: `${theme === "light" ? 'var(--color-dark)' : '#ffffff99'}`,
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: "12px",
          },
        },
        labels: {
          style: {
            fontSize: '12px',
            fontFamily: 'inherit',
            fontWeight: 400,
            colors: `${theme === "light" ? 'var(--color-muted)' : '#ffffff'}`,
          },
        },
      },
    ],
    tooltip: {
      shared: true,
      intersect: false,
      theme: theme,
    },
    legend: {
      show: false,
      position: "top",
      horizontalAlign: "center",
      fontFamily: "inherit",
    },
    grid: {
      borderColor: `${theme === "light" ? 'var(--color-border)' : '#ffffff4a'}`,
      strokeDashArray: 4,
    },
  };

  const chartSeries = [
    {
      name: "Revenue ($)",
      type: "line",
      data: revenueData,
    },
    {
      name: "Attendance",
      type: "area",
      data: attendanceData,
    },
  ];

  return (
    <Card className="pb-0 overflow-hidden px-0 pe-4">
      <div className="flex items-start justify-between mb-6 px-6 pe-2">
        <h6 className="text-lg tracking-normal font-semibold text-dark leading-none">
          Weekly Revenue & Attendance
        </h6>
      </div>
      <ApexChart
        options={chartOptions}
        series={chartSeries}
        type="area"
        height={330}
      />
    </Card>
  );
};

export default RevenueAttendanceChart;
