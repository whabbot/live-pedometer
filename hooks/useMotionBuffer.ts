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

export function useBuffer<T>(bufferSize: number = 50) {
  const [buffer, setBuffer] = useState<T[]>([]);

  const addToBuffer = useCallback(
    (point: T) => {
      setBuffer((prev) => [...prev.slice(-bufferSize + 1), point]);
    },
    [bufferSize]
  );

  const clear = useCallback(() => {
    setBuffer([]);
  }, []);

  return { buffer, addToBuffer, clear };
}

export function useBufferedData<T>(source: T, bufferSize: number = 50) {
  const { buffer, addToBuffer, clear } = useBuffer<T>(bufferSize);

  useEffect(() => {
    if (source) {
      addToBuffer(source);
    }
  }, [source, addToBuffer]);

  return { buffer, clear };
}

export function useMotionBuffer(bufferSize: number = 50) {
  const [buffer, setBuffer] = useState<BufferState>({
    x: [0, 0],
    y: [0, 0],
    z: [0, 0],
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
    setBuffer({ x: [0, 0], y: [0, 0], z: [0, 0] });
  }, []);

  return { buffer, addPoint, clear };
}

export function useBufferedMotionData(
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
