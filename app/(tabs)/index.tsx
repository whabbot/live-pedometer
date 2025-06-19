import Graph from "@/components/Graph";
import { useAccelerometerData } from "@/hooks/useAcceleromterData";
import { movingAverageFilter } from "@/services/filters";
import { Accelerometer } from "expo-sensors";
import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";

const MAX_POINTS = 50;

export default function App() {
  const rawAcceleration = useAccelerometerData(100); // 10Hz
  const [data, setData] = useState<{ x: number[]; y: number[]; z: number[] }>({
    x: [],
    y: [],
    z: [],
  });

  useEffect(() => {
    if (!rawAcceleration) return;

    setData((prev) => ({
      ...prev,
      x: [
        ...prev.x.slice(-MAX_POINTS + 1),
        movingAverageFilter(rawAcceleration.x),
      ],
      y: [
        ...prev.y.slice(-MAX_POINTS + 1),
        movingAverageFilter(rawAcceleration.y),
      ],
      z: [
        ...prev.z.slice(-MAX_POINTS + 1),
        movingAverageFilter(rawAcceleration.z),
      ],
    }));
  }, [rawAcceleration]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Live Accelerometer</Text>
      {!Accelerometer.isAvailableAsync()}
      <Text>
        Total Acceleration:{" "}
        {rawAcceleration === null
          ? "N/A"
          : Math.sqrt(
              rawAcceleration.x ** 2 +
                rawAcceleration.y ** 2 +
                rawAcceleration.z ** 2
            ).toFixed(2)}
      </Text>
      <Graph data={data} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 18, textAlign: "center", marginBottom: 10 },
});
