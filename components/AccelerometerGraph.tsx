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
      <Text style={styles.title}>Device acceleration</Text>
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

  const accelerationInDirectionOfGravity = React.useMemo(() => {
    const gravityAcceleration = {
      x: netAcceleration?.x ?? 0 - (userAcceleration?.x ?? 0),
      y: netAcceleration?.y ?? 0 - (userAcceleration?.y ?? 0),
      z: netAcceleration?.z ?? 0 - (userAcceleration?.z ?? 0),
    };
    return {
      x: 0,
      y: 0,
      z: Math.sqrt(
        gravityAcceleration.x * gravityAcceleration.x +
          gravityAcceleration.y * gravityAcceleration.y +
          gravityAcceleration.z * gravityAcceleration.z
      ),
      timestamp: netAcceleration?.timestamp ?? 0,
    };
  }, [
    netAcceleration?.timestamp,
    netAcceleration?.x,
    netAcceleration?.y,
    netAcceleration?.z,
    userAcceleration?.x,
    userAcceleration?.y,
    userAcceleration?.z,
  ]);

  const { buffer: data } = useBufferedData(
    accelerationInDirectionOfGravity,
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
