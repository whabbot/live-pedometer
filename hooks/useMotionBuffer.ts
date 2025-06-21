import { useCallback, useEffect, useState } from "react";

export type Point3D = {
  x: number;
  y: number;
  z: number;
};

type BufferState = {
  x: number[];
  y: number[];
  z: number[];
};

export function useMotionBuffer(bufferSize: number = 50) {
  const [buffer, setBuffer] = useState<BufferState>({
    x: [],
    y: [],
    z: [],
  });

  const addPoint = useCallback(
    (point: Point3D) => {
      setBuffer((prev) => ({
        x: [...prev.x.slice(-bufferSize + 1), point.x],
        y: [...prev.y.slice(-bufferSize + 1), point.y],
        z: [...prev.z.slice(-bufferSize + 1), point.z],
      }));
    },
    [bufferSize]
  );

  const clear = useCallback(() => {
    setBuffer({ x: [], y: [], z: [] });
  }, []);

  return { buffer, addPoint, clear };
}

export function useBufferedData(
  source: Point3D | null | undefined,
  bufferSize: number = 50
) {
  const { buffer, addPoint, clear } = useMotionBuffer(bufferSize);

  useEffect(() => {
    if (source) {
      addPoint(source);
    }
  }, [source, addPoint]);

  return { buffer, clear };
}
