import { useAccelerometerData } from "@/hooks/useAcceleromterData";
import { useDeviceMotionData } from "@/hooks/useDeviceMotionData";
import { useBufferedData } from "@/hooks/useMotionBuffer";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Graph from "./Graph";

export function AccelerometerGraph() {
  const rawAcceleration = useAccelerometerData(100);
  const { buffer: data } = useBufferedData(rawAcceleration, 50);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Accelerometer</Text>
      <Graph data={data} />
    </View>
  );
}

export function DeviceMotionAcceleromterGraph() {
  const acceleration = useDeviceMotionData(200);
  const { buffer: data } = useBufferedData(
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
  const { buffer: data } = useBufferedData(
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
  const acceleration = useDeviceMotionData(200);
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

  const { buffer: data } = useBufferedData(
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

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 18, textAlign: "center", marginBottom: 10 },
});
