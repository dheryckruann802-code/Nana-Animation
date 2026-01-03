
import { Vector2 } from '../types';

/**
 * Calculates the perpendicular distance from a point to a line segment.
 */
function getSqDistPointSegment(p: Vector2, p1: Vector2, p2: Vector2): number {
  let x = p1.x,
    y = p1.y,
    dx = p2.x - x,
    dy = p2.y - y;

  if (dx !== 0 || dy !== 0) {
    let t = ((p.x - x) * dx + (p.y - y) * dy) / (dx * dx + dy * dy);

    if (t > 1) {
      x = p2.x;
      y = p2.y;
    } else if (t > 0) {
      x += dx * t;
      y += dy * t;
    }
  }

  dx = p.x - x;
  dy = p.y - y;

  return dx * dx + dy * dy;
}

/**
 * Ramer-Douglas-Peucker algorithm for path simplification.
 * 
 * PERFORMANCE NOTE: This is a prime candidate for WebAssembly (WASM) implementation
 * if handling thousands of points in real-time to avoid UI jank.
 */
export function simplifyPath(points: Vector2[], tolerance: number = 1): Vector2[] {
  if (points.length <= 2) return points;

  let sqTolerance = tolerance * tolerance;
  let dmax = 0;
  let index = 0;

  for (let i = 1; i < points.length - 1; i++) {
    let sqDist = getSqDistPointSegment(points[i], points[0], points[points.length - 1]);
    if (sqDist > dmax) {
      index = i;
      dmax = sqDist;
    }
  }

  if (dmax > sqTolerance) {
    let res1 = simplifyPath(points.slice(0, index + 1), tolerance);
    let res2 = simplifyPath(points.slice(index), tolerance);
    return [...res1.slice(0, res1.length - 1), ...res2];
  } else {
    return [points[0], points[points.length - 1]];
  }
}
