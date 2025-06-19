import Graph from "@/components/Graph";
import { useAccelerometerData } from "@/hooks/useAcceleromterData";
import { movingAverageFilter } from "@/services/filters";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const MAX_POINTS = 50;

export function AccelerationGraph({
  acceleration,
}: {
  acceleration: ReturnType<typeof useAccelerometerData>;
}) {
  const [data, setData] = useState<{ x: number[]; y: number[]; z: number[] }>({
    x: [],
    y: [],
    z: [],
  });

  useEffect(() => {
    if (!acceleration) return;

    setData((prev) => ({
      ...prev,
      x: [
        ...prev.x.slice(-MAX_POINTS + 1),
        movingAverageFilter(acceleration.x),
      ],
      y: [
        ...prev.y.slice(-MAX_POINTS + 1),
        movingAverageFilter(acceleration.y),
      ],
      z: [
        ...prev.z.slice(-MAX_POINTS + 1),
        movingAverageFilter(acceleration.z),
      ],
    }));
  }, [acceleration]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Accelerometer</Text>
      <Text>
        Total Acceleration:{" "}
        {acceleration === null
          ? "N/A"
          : Math.sqrt(
              acceleration.x ** 2 + acceleration.y ** 2 + acceleration.z ** 2
            ).toFixed(2)}
      </Text>
      <Graph data={data} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 18, textAlign: "center", marginBottom: 10 },
});
