"use client";

import ReactECharts from "echarts-for-react";

export default function GrossMarginTrend() {
  const option = {
    tooltip: {
      trigger: "axis",
    },

    xAxis: {
      type: "category",
      data: ["Q1", "Q2", "Q3", "Q4"],

      axisLabel: {
        color: "#CBD5E1",
      },
    },

    yAxis: {
      type: "value",

      axisLabel: {
        color: "#CBD5E1",
      },

      splitLine: {
        lineStyle: {
          color: "#1E293B",
        },
      },
    },

    series: [
      {
        data: [38, 36, 34, 35],

        type: "line",

        smooth: true,

        lineStyle: {
          width: 4,
          color: "#8B5CF6",
        },

        areaStyle: {
          opacity: 0.2,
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