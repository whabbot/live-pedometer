import { FilteredAccelerationInDirectionOfGravityGraph } from "@/components/AccelerometerGraph";
import React from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* <DeviceMotionAcceleromterIncludingGravityGraph />
        <DeviceMotionAcceleromterGraph /> */}
        {/* <AccelerationInDirectionOfGravityGraph /> */}
        <FilteredAccelerationInDirectionOfGravityGraph />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
