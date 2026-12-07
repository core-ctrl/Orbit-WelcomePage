import fs from "node:fs";

// Prepare Natural Earth 1:50m country polygons for the canvas globe.
// The source dataset is public domain: https://www.naturalearthdata.com/
const input = "src/data/world-countries.json";
const output = "src/data/world-country-polygons.json";
const tolerance = 0.13;

function simplifyLine(points) {
  if (points.length <= 4) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  const toleranceSquared = tolerance * tolerance;

  while (stack.length) {
    const [firstIndex, lastIndex] = stack.pop();
    const first = points[firstIndex];
    const last = points[lastIndex];
    const dx = last[0] - first[0];
    const dy = last[1] - first[1];
    const lengthSquared = dx * dx + dy * dy;
    let maxDistance = toleranceSquared;
    let splitIndex = -1;

    for (let index = firstIndex + 1; index < lastIndex; index++) {
      const point = points[index];
      const projection = lengthSquared
        ? Math.max(0, Math.min(1, ((point[0] - first[0]) * dx + (point[1] - first[1]) * dy) / lengthSquared))
        : 0;
      const offsetX = point[0] - (first[0] + projection * dx);
      const offsetY = point[1] - (first[1] + projection * dy);
      const distance = offsetX * offsetX + offsetY * offsetY;
      if (distance > maxDistance) {
        maxDistance = distance;
        splitIndex = index;
      }
    }

    if (splitIndex !== -1) {
      keep[splitIndex] = 1;
      stack.push([firstIndex, splitIndex], [splitIndex, lastIndex]);
    }
  }

  return points.filter((_, index) => keep[index]);
}

function simplifyRing(ring) {
  const simplified = simplifyLine(ring);
  if (simplified.length < 4) return ring;
  const first = simplified[0];
  const last = simplified[simplified.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) simplified.push([...first]);
  return simplified;
}

const source = JSON.parse(fs.readFileSync(input, "utf8"));
const polygons = [];
for (const feature of source.features) {
  const geometry = feature.geometry;
  if (!geometry) continue;
  const countryPolygons = geometry.type === "Polygon"
    ? [geometry.coordinates]
    : geometry.type === "MultiPolygon"
      ? geometry.coordinates
      : [];

  for (const polygon of countryPolygons) {
    const rings = polygon.map(simplifyRing).filter((ring) => ring.length >= 4);
    if (!rings.length) continue;
    const outer = rings[0];
    const lons = outer.map(([lon]) => lon);
    const lats = outer.map(([, lat]) => lat);
    polygons.push({
      india: feature.properties.ADMIN === "India",
      bounds: [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)],
      rings,
    });
  }
}

fs.writeFileSync(output, JSON.stringify(polygons));
const points = polygons.reduce((count, polygon) => count + polygon.rings.reduce((ringCount, ring) => ringCount + ring.length, 0), 0);
console.log(`Prepared ${polygons.length} country polygons (${points} outline points).`);
