const buffer: number[] = [];
const windowSize = 5;

export function movingAverageFilter(value: number): number {
  buffer.push(value);
  if (buffer.length > windowSize) buffer.shift();
  return buffer.reduce((a, b) => a + b, 0) / buffer.length;
}
