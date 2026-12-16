/**
 * Estimate number of standard bricks required for a wall area.
 * Includes an optional wastage factor (default 5%).
 */
export function estimateBrickCount(
  wallAreaSqm: number,
  bricksPerSqm = 52,
  wastagePercent = 5,
): number {
  if (wallAreaSqm <= 0 || bricksPerSqm <= 0) return 0;
  const raw = wallAreaSqm * bricksPerSqm;
  return Math.ceil(raw * (1 + wastagePercent / 100));
}

/**
 * Estimate cubic metres of sand or aggregate required for a rectangular volume.
 * Includes an optional compaction/wastage factor (default 10%).
 */
export function estimateSandVolumeM3(
  lengthMeters: number,
  widthMeters: number,
  depthMeters: number,
  wastagePercent = 10,
): number {
  if (lengthMeters <= 0 || widthMeters <= 0 || depthMeters <= 0) return 0;
  const volume = lengthMeters * widthMeters * depthMeters;
  return Number((volume * (1 + wastagePercent / 100)).toFixed(2));
}
