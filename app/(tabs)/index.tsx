import {
  AccelerationInDirectionOfGravityGraph,
  DeviceMotionAcceleromterGraph,
  DeviceMotionAcceleromterIncludingGravityGraph,
} from "@/components/AccelerometerGraph";
import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* <AccelerometerGraph /> */}
      <DeviceMotionAcceleromterGraph />
      <DeviceMotionAcceleromterIncludingGravityGraph />
      <AccelerationInDirectionOfGravityGraph />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#fff" },
});
