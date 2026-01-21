export const getConvexHull = (points: {x: number, z: number}[]) => {
  if (points.length < 3) return points;

  points.sort((a, b) => a.x === b.x ? a.z - b.z : a.x - b.x);

  const cross = (o: {x: number, z: number}, a: {x: number, z: number}, b: {x: number, z: number}) =>
    (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);

  const lower: {x: number, z: number}[] = [];
  for (let p of points) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper: {x: number, z: number}[] = [];
  for (let i = points.length - 1; i >= 0; i--) {
    const p = points[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  upper.pop();
  lower.pop();
  return lower.concat(upper);
};
