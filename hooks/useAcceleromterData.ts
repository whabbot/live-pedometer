import { Accelerometer, AccelerometerMeasurement } from "expo-sensors";
import { useEffect, useState } from "react";

export function useAccelerometerData(interval: number = 100) {
  const [acceleration, setAcceleration] =
    useState<AccelerometerMeasurement | null>(null);

  useEffect(() => {
    Accelerometer.setUpdateInterval(interval);
    const subscription = Accelerometer.addListener((acceleration) => {
      setAcceleration(acceleration);
    });
    return () => subscription.remove();
  }, [interval]);

  return acceleration;
}
