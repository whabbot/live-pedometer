import { DeviceMotion, DeviceMotionMeasurement } from "expo-sensors";
import { useEffect, useState } from "react";

export function useDeviceMotionData(interval: number = 100) {
  const [motion, setMotion] = useState<DeviceMotionMeasurement | null>(null);

  useEffect(() => {
    DeviceMotion.setUpdateInterval(interval);
    const subscription = DeviceMotion.addListener((motion) => {
      setMotion(motion);
    });
    return () => subscription.remove();
  }, [interval]);

  return motion;
}
