import { matchFont } from "@shopify/react-native-skia";
import React from "react";
import { Dimensions, Platform, View } from "react-native";
import { CartesianChart, Line } from "victory-native";

const screenWidth = Dimensions.get("window").width;

export default function Graph({
  data,
}: {
  data: { x: number[]; y: number[]; z: number[] };
}) {
  const dataPoints = data.x.map((value, index) => ({
    time: index,
    x: value,
    y: data.y[index],
    z: data.z[index],
  }));

  const allValues = [...data.x, ...data.y, ...data.z];
  const maxAbsValue = Math.max(9.81, ...allValues.map(Math.abs));
  const domainPadding = maxAbsValue * 0.1;

  const fontFamily = Platform.select({
    ios: "Helvetica",
    default: "sans-serif",
  });
  const fontStyle = {
    fontFamily,
  };
  const font = matchFont(fontStyle);

  if (dataPoints.length === 0) return null;

  return (
    <View style={{ height: 220, width: screenWidth }}>
      <CartesianChart
        data={dataPoints}
        xKey="time"
        yKeys={Object.keys(data) as (keyof typeof data)[]}
        domain={{
          y: [-maxAbsValue, maxAbsValue],
        }}
        domainPadding={domainPadding}
        yAxis={[{ font }]}
      >
        {({ points }) => (
          <>
            <Line points={points.x} color="red" strokeWidth={3} />
            <Line points={points.y} color="green" strokeWidth={3} />
            <Line points={points.z} color="blue" strokeWidth={3} />
          </>
        )}
      </CartesianChart>
    </View>
  );
}
