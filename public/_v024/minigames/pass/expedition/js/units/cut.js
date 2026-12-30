// 裁剪：少数模型有「只在这个框里露出来」的部件，把三角形裁到框里再画，不用切换绘制状态。
export const STRIDE = 5; // 顶点布局：x、y、u、v、颜色

/** 裁剪框离线时已经切成三角形，这里取出每个三角形的三个角，统一成同一个绕向。 */
export function shapesOf({ triangles }, spots) {
  const shapes = [];
  for (let i = 0; i < triangles.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((n) => [spots[triangles[i + n] * 2], spots[triangles[i + n] * 2 + 1]]);
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (Math.abs(area) > 1e-3) shapes.push(area > 0 ? [a, b, c] : [a, c, b]);
  }
  return shapes;
}

/** 留下多边形在 a→b 这条边内侧的部分，切口处的贴图坐标按比例补。 */
function cutEdge(points, a, b) {
  const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const kept = [];
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length];
    const [dp, dq] = [side(p), side(q)];
    if (dp >= 0) kept.push(p);
    if ((dp >= 0) !== (dq >= 0)) kept.push(p.map((value, n) => value + (q[n] - value) * dp / (dp - dq)));
  });
  return kept;
}

export function cutPart(mesh, { uv, triangles }, spots, color, shapes) {
  for (let i = 0; i < triangles.length; i += 3) {
    const corner = [0, 1, 2].map((n) => {
      const at = triangles[i + n] * 2;
      return [spots[at], spots[at + 1], uv[at], uv[at + 1]];
    });
    for (const shape of shapes) {
      let points = corner;
      for (let e = 0; e < 3 && points.length; e += 1) points = cutEdge(points, shape[e], shape[(e + 1) % 3]);
      if (points.length > 2) writeFan(mesh, points, color);
    }
  }
}

function writeFan(mesh, points, color) {
  const { floats, whole, order } = mesh.reserve(points.length, (points.length - 2) * 3);
  const base = mesh.vertices;
  points.forEach((point, i) => {
    floats.set(point, (base + i) * STRIDE);
    whole[(base + i) * STRIDE + 4] = color;
  });
  for (let i = 2; i < points.length; i += 1) {
    order.set([base, base + i - 1, base + i], mesh.indices);
    mesh.indices += 3;
  }
  mesh.vertices += points.length;
}
