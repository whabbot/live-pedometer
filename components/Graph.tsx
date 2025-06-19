import React from "react";
import { Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function Graph({
  data,
}: {
  data: { x: number[]; y: number[]; z: number[] };
}) {
  const datasets = [
    {
      data: data.x,
      color: (opacity = 0) => `rgba(255, 0, 0, ${opacity})`,
    },
    {
      data: data.y,
      color: (opacity = 1) => `rgba(0, 255, 0, ${opacity})`,
    },
    {
      data: data.z,
      color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`,
    },
  ].filter((dataset) => dataset.data.length > 0);

  if (datasets.length === 0) return null;

  const maxAbsValue = Math.max(
    ...datasets.map((dataset) => Math.max(...dataset.data.map(Math.abs)))
  );

  return (
    <LineChart
      data={{
        labels: [],
        datasets: [
          ...datasets,
          {
            data: [-Math.max(9.81, maxAbsValue)], // min
          },
          {
            data: [Math.max(9.81, maxAbsValue)], // max
          },
        ],
        legend: ["X", "Y", "Z"],
      }}
      width={screenWidth}
      height={220}
      chartConfig={{
        backgroundGradientFrom: "#FFF",
        backgroundGradientFromOpacity: 0,
        backgroundGradientTo: "#FFF",
        backgroundGradientToOpacity: 0,
        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        strokeWidth: 5,
      }}
      bezier
      withDots={false}
      withShadow={false}
      withInnerLines={false}
      withOuterLines={false}
    />
  );
}
