'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'
import { Card } from '@/components/ui/card'
import { useTheme } from 'next-themes'

const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false })

const RevenueStackedBarChart = () => {
    const {theme} = useTheme();
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      fontFamily: 'inherit',
      stacked: true,
      toolbar: { show: false },
    },
    legend:{
        show:false
      },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 6,
        columnWidth: '40%',
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      title: { text: 'Day of Week' },
      labels:{
        show:true,
        style: {
          fontSize: '12px',
          fontFamily: 'inherit',
          fontWeight: 400,
          cssClass: 'apexcharts-xaxis-label',
      },
    },
    },
    yaxis: {
      title: { text: 'Revenue ($)' },
      labels:{
        show:true,
        style: {
          fontSize: '12px',
          fontFamily: 'inherit',
          fontWeight: 400,
          cssClass: 'apexcharts-xaxis-label',
      },
      }
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      y: {
        formatter: (val: number) => `$${val}`,
      },
    },
    colors: ['var(--color-secondary)', 'var(--color-primary)', '#0000001a'], // Vinyasa, Yin, Hatha
    grid: {
        show: true,
        borderColor: `${theme === "light" ? 'var(--color-border)' : 'var(--color-darkborder)'}`,
        strokeDashArray: 5
      },
  }

  const chartSeries = [
    {
      name: 'Vinyasa Flow',
      data: [100, 120, 90, 110, 130, 150, 80],
    },
    {
      name: 'Yin Yoga',
      data: [40, 35, 60, 45, 30, 50, 20],
    },
    {
      name: 'Hatha Yoga',
      data: [30, 25, 40, 35, 20, 40, 15],
    },
  ]

  return (
    <Card className="pb-0 overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <h6 className="text-lg font-semibold text-dark">
          Weekly Class Revenue
        </h6>
      </div>
      <ApexChart
        options={chartOptions}
        series={chartSeries}
        type="bar"
        height={320}
        
      />
    </Card>
  )
}

export default RevenueStackedBarChart
