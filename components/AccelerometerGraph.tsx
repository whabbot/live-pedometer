import { useAccelerometerData } from "@/hooks/useAcceleromterData";
import { useDeviceMotionData } from "@/hooks/useDeviceMotionData";
import {
  useBuffer,
  useBufferedData,
  useBufferedMotionData,
} from "@/hooks/useMotionBuffer";
import Filter from "@/services/Filter";
import { dotProduct } from "@/services/mathsOperations";
import { DataPoint } from "@/services/Processor";
import { matchFont } from "@shopify/react-native-skia";
import React, { useEffect, useMemo } from "react";
import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";
import { CartesianChart, Line } from "victory-native";
import Graph from "./Graph";

export function AccelerometerGraph() {
  const rawAcceleration = useAccelerometerData(100);
  const { buffer: data } = useBufferedMotionData(rawAcceleration, 50);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Accelerometer</Text>
      <Graph data={data} />
    </View>
  );
}

export function DeviceMotionAcceleromterGraph() {
  const acceleration = useDeviceMotionData(200);
  const { buffer: data } = useBufferedMotionData(
    acceleration?.acceleration ?? null,
    50
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acceleration minus gravity</Text>
      <Graph data={data} />
    </View>
  );
}

export function DeviceMotionAcceleromterIncludingGravityGraph() {
  const acceleration = useDeviceMotionData(200);
  const { buffer: data } = useBufferedMotionData(
    acceleration?.accelerationIncludingGravity ?? null,
    50
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total acceleration including gravity</Text>
      <Graph data={data} />
    </View>
  );
}

export function AccelerationInDirectionOfGravityGraph() {
  const acceleration = useDeviceMotionData(10);
  const netAcceleration = acceleration?.accelerationIncludingGravity ?? null;
  const userAcceleration = acceleration?.acceleration ?? null;

  const userAccelerationInDirectionOfGravity = React.useMemo(() => {
    if (!netAcceleration || !userAcceleration)
      return { x: 0, y: 0, z: 0, timestamp: 0 };
    const gravityAcceleration = {
      x: netAcceleration.x - userAcceleration.x,
      y: netAcceleration.y - userAcceleration.y,
      z: netAcceleration.z - userAcceleration.z,
      timestamp: netAcceleration.timestamp,
    };

    // Note: should be 9.81, but can be off due to sensor imperfections.
    const gravitySize = Math.sqrt(
      gravityAcceleration.x * gravityAcceleration.x +
        gravityAcceleration.y * gravityAcceleration.y +
        gravityAcceleration.z * gravityAcceleration.z
    );
    return {
      x: 0,
      y: 0,
      z:
        (userAcceleration.x * gravityAcceleration.x) / gravitySize +
        (userAcceleration.y * gravityAcceleration.y) / gravitySize +
        (userAcceleration.z * gravityAcceleration.z) / gravitySize,
      timestamp: netAcceleration.timestamp,
    };
  }, [netAcceleration, userAcceleration]);

  const { buffer: data } = useBufferedMotionData(
    userAccelerationInDirectionOfGravity,
    50
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acceleration in direction of gravity</Text>
      <Graph data={data} />
    </View>
  );
}

export function FilteredAccelerationInDirectionOfGravityGraph() {
  const acceleration = useDeviceMotionData(10);
  const netAcceleration = acceleration?.accelerationIncludingGravity ?? null;
  const userAcceleration = acceleration?.acceleration ?? null;

  const gravityAcceleration = React.useMemo(() => {
    if (!netAcceleration || !userAcceleration) return null;
    const gravityAcceleration = {
      x: netAcceleration.x - userAcceleration.x,
      y: netAcceleration.y - userAcceleration.y,
      z: netAcceleration.z - userAcceleration.z,
      timestamp: netAcceleration.timestamp,
    };
    return gravityAcceleration;
  }, [netAcceleration, userAcceleration]);

  const combinedAcceleration: DataPoint | null = useMemo(() => {
    if (!userAcceleration || !gravityAcceleration) return null;
    return [
      [userAcceleration.x, userAcceleration.y, userAcceleration.z],
      [gravityAcceleration.x, gravityAcceleration.y, gravityAcceleration.z],
    ];
  }, [userAcceleration, gravityAcceleration]);

  const accelerationInDirectionOfGravity = React.useMemo(() => {
    if (!combinedAcceleration) return null;
    return dotProduct(...combinedAcceleration);
  }, [combinedAcceleration]);

  const { buffer: combinedAccelerationData } = useBufferedData(
    accelerationInDirectionOfGravity,
    50
  );

  const { buffer: filteredData, addToBuffer: addToFilteredData } =
    useBuffer<number>(50);

  useEffect(() => {
    const nextLowFilteredValue = Filter.nextLow5HzValue(
      combinedAccelerationData.filter((d) => d !== null),
      filteredData
    );
    addToFilteredData(nextLowFilteredValue);
  }, [accelerationInDirectionOfGravity]);

  // console.log("filteredData :>> ", filteredData);

  if (!combinedAccelerationData.length) {
    return null;
  }

  const fontFamily = Platform.select({
    ios: "Helvetica",
    default: "sans-serif",
  });
  const fontStyle = {
    fontFamily,
  };
  const font = matchFont(fontStyle);
  const dataPoints = filteredData.map((value, index) => ({
    time: index,
    value,
  }));
  if (dataPoints.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acceleration in direction of gravity</Text>
      <View style={{ height: 220, width: Dimensions.get("window").width }}>
        <CartesianChart
          data={dataPoints}
          xKey="time"
          yKeys={["value"]}
          yAxis={[{ font }]}
        >
          {({ points }) => (
            <Line points={points.value} color="red" strokeWidth={3} />
          )}
        </CartesianChart>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 18, textAlign: "center", marginBottom: 10 },
});
