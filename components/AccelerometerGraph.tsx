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

export function AccelerationInDirectionOfGravityGraph() {
  const acceleration = useDeviceMotionData(200);
  const netAcceleration = acceleration?.accelerationIncludingGravity ?? null;
  const userAcceleration = acceleration?.acceleration ?? null;
  const gravityAcceleration = {
    x: netAcceleration?.x ?? 0 - (userAcceleration?.x ?? 0),
    y: netAcceleration?.y ?? 0 - (userAcceleration?.y ?? 0),
    z: netAcceleration?.z ?? 0 - (userAcceleration?.z ?? 0),
  };

  const accelerationInDirectionOfGravity = {
    x: 0,
    y: 0,
    z: Math.sqrt(
      gravityAcceleration.x * gravityAcceleration.x +
        gravityAcceleration.y * gravityAcceleration.y +
        gravityAcceleration.z * gravityAcceleration.z
    ),
    timestamp: netAcceleration?.timestamp ?? 0,
  };

  return <AccelerationGraph acceleration={accelerationInDirectionOfGravity} />;
}
