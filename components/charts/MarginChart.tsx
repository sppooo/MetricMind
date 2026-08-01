"use client";

import ReactECharts from "echarts-for-react";

export default function MarginChart() {
  const option = {
    backgroundColor: "transparent",

    tooltip: {},

    xAxis: {
      type: "category",
      data: ["NA", "EU", "APAC", "LATAM"],

      axisLabel: {
        color: "#CBD5E1",
      },
    },

    yAxis: {
      type: "value",

      splitLine: {
        lineStyle: {
          color: "#1E293B",
        },
      },

      axisLabel: {
        color: "#CBD5E1",
      },
    },

    series: [
      {
        data: [42, 31, 37, 28],
        type: "bar",

        itemStyle: {
          borderRadius: 8,
          color: "#22D3EE",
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