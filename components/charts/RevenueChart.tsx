"use client";

import ReactECharts from "echarts-for-react";

export default function RevenueChart() {
  const option = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "axis",
    },

    legend: {
      textStyle: {
        color: "#CBD5E1",
      },
    },

    grid: {
      left: 40,
      right: 20,
      top: 40,
      bottom: 40,
    },

    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

      axisLine: {
        lineStyle: {
          color: "#334155",
        },
      },

      axisLabel: {
        color: "#94A3B8",
      },
    },

    yAxis: {
      type: "value",

      axisLine: {
        lineStyle: {
          color: "#334155",
        },
      },

      splitLine: {
        lineStyle: {
          color: "#1E293B",
        },
      },

      axisLabel: {
        color: "#94A3B8",
      },
    },

    series: [
      {
        name: "Revenue",
        type: "line",
        smooth: true,
        data: [8, 9, 11, 10, 13, 15],
        lineStyle: {
          color: "#22D3EE",
          width: 4,
        },
        areaStyle: {
          opacity: 0.15,
        },
      },
      {
        name: "COGS",
        type: "line",
        smooth: true,
        data: [5, 5.5, 6, 6.4, 7.2, 8],
        lineStyle: {
          color: "#8B5CF6",
          width: 4,
        },
        areaStyle: {
          opacity: 0.1,
        },
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: 320 }}
    />
  );
}