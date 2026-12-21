// The sticky anchor crosses the route one pixel per pixel of scroll.
export function roverOffset(top: number, height: number, viewport: number) {
  return Math.max(0, Math.min(height, viewport / 2 - top));
}

// The same coordinates draw the dotted route and steer the rover along it.
export function roverPath(width: number, height: number, dates: number[], projectsTop: number, viewport: number) {
  const center = width / 2;
  const bend = width * 0.19;
  // A long detour on a short landscape screen can put the rover outside the viewport.
  const radius = Math.min(width, 80, viewport * 0.09, projectsTop, height - projectsTop);
  let x = center;
  let y = 0;
  let side = -1;
  let path = `M ${x} 0`;

  // Meet each date at the center of the lane, with a vertical tangent.
  const windTo = (end: number) => {
    if (end <= y) return;
    const steps = Math.max(1, Math.round((end - y) / (90 + width / 2)));
    const step = (end - y) / steps;
    for (let i = 1; i <= steps; i++) {
      const next = i === steps ? center : center + bend * side;
      path += ` C ${x} ${y + step * 0.4} ${next} ${y + step * 0.6} ${next} ${y + step}`;
      x = next;
      y += step;
      side *= -1;
    }
  };

  for (const date of dates) windTo(date);
  windTo(projectsTop - radius);
  // Curl through the empty space between sections, clear of the cards and headings.
  const point = (dx: number, dy: number) => `${center + dx * radius} ${projectsTop + dy * radius}`;
  path += ` C ${point(0, -0.25)} ${point(1.3, 0.6)} ${point(1.95, 0.6)}`;
  path += ` C ${point(2.85, 0.6)} ${point(2.85, -0.6)} ${point(1.95, -0.6)}`;
  path += ` C ${point(1.3, -0.6)} ${point(0, 0.25)} ${point(0, 1)}`;
  y = projectsTop + radius;
  windTo(height);
  return path;
}

// The sticky anchor handles vertical travel. Only the loop needs vertical motion relative to it.
export function roverKeyframes(
  path: Pick<SVGPathElement, "getTotalLength" | "getPointAtLength">,
  projectsTop: number,
  viewport: number,
) {
  const length = path.getTotalLength();
  const steps = Math.max(1, Math.ceil(length / 8));
  const points = Array.from({ length: steps + 1 }, (_, i) => path.getPointAtLength(length * i / steps));
  const height = points[steps].y;
  // Spread the extra distance through the curl over a short approach and exit.
  const approach = Math.min(180, viewport * 0.2, projectsTop, height - projectsTop);
  const start = points.findIndex(({ y }) => y >= projectsTop - approach);
  const end = points.findIndex(({ y }) => y >= projectsTop + approach);
  let angle = 0;
  return points.map(({ x, y }, i) => {
    let distance = y;
    if (i > start && i < end) {
      distance = points[start].y + (points[end].y - points[start].y) * (i - start) / (end - start);
    }
    // Steer along the chord between the front and rear wheels to soften sharp turns.
    const before = points[Math.max(0, i - 2)];
    const after = points[Math.min(steps, i + 2)];
    // Hido faces down at zero degrees. Keep the heading continuous across ±180°.
    const heading = Math.atan2(before.x - after.x, after.y - before.y) * 180 / Math.PI;
    angle = heading + 360 * Math.round((angle - heading) / 360);
    return {
      offset: distance / height,
      transform: `translate3d(${x - points[0].x}px, ${y - distance}px, 0) rotate(${angle}deg)`,
    };
  });
}
