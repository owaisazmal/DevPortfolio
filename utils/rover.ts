// The rover enters near the upper third of the screen and finishes near the lower third.
export function roverOffset(top: number, height: number, viewport: number) {
  if (height <= 0) return 0;
  const travel = Math.min(height / 2, viewport * 0.3);
  const start = (viewport - travel) / 2;
  const progress = (start - top) / (height - travel);
  return Math.min(1, Math.max(0, progress)) * height;
}
