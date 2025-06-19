import { useAccelerometerData } from "@/hooks/useAcceleromterData";
import { useDeviceMotionData } from "@/hooks/useDeviceMotionData";
import React from "react";
import { AccelerationGraph } from "./AccelerationGraphs";

export function AccelerometerGraph() {
  const rawAcceleration = useAccelerometerData(100);
  return <AccelerationGraph acceleration={rawAcceleration} />;
}

export function DeviceMotionAcceleromterGraph() {
  const acceleration = useDeviceMotionData(200);
  return (
    <AccelerationGraph acceleration={acceleration?.acceleration ?? null} />
  );
}

export function DeviceMotionAcceleromterIncludingGravityGraph() {
  const acceleration = useDeviceMotionData(200);
  return (
    <AccelerationGraph
      acceleration={acceleration?.accelerationIncludingGravity ?? null}
    />
  );
}
