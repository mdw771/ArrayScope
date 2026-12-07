export function cOrderElementIndex(
  shape: readonly number[],
  sliceIndex: number,
  y: number,
  x: number,
): number {
  if (shape.length === 0) return 0;
  if (shape.length === 1) return x;
  return (sliceIndex * shape.at(-2)! + y) * shape.at(-1)! + x;
}

export function fortranOrderElementIndex(
  shape: readonly number[],
  sliceIndex: number,
  y: number,
  x: number,
): number {
  if (shape.length === 0) return 0;
  if (shape.length === 1) return x;
  return fortranImageElementIndex(shape, shape.length - 2, sliceIndex, y, x);
}

export function channelElementIndex(
  shape: readonly number[], sliceIndex: number, y: number, x: number, channel: number,
  fortranOrder: boolean,
): number {
  const width = shape.at(-2)!;
  if (fortranOrder) {
    return fortranImageElementIndex(shape, shape.length - 3, sliceIndex, y, x + width * channel);
  }
  return ((sliceIndex * shape.at(-3)! + y) * width + x) * shape.at(-1)! + channel;
}

function fortranImageElementIndex(
  shape: readonly number[], yAxis: number, sliceIndex: number, y: number, columnIndex: number,
): number {
  let index = y + shape[yAxis]! * columnIndex;
  // Decode the logical C-order slice index and fold each coordinate into the Fortran offset.
  for (let axis = yAxis - 1; axis >= 0; axis -= 1) {
    const axisSize = shape[axis]!;
    index = index * axisSize + sliceIndex % axisSize;
    sliceIndex = Math.floor(sliceIndex / axisSize);
  }
  return index;
}
