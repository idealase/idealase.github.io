/**
 * Compass bearing for a screen-space vector, rounded and normalised to 0–359.
 * @param {number} x
 * @param {number} y
 * @returns {number | null}
 */
export function compassBearing(x, y) {
  if (x === 0 && y === 0) return null;
  return (Math.round(Math.atan2(x, -y) * 180 / Math.PI) + 360) % 360;
}
