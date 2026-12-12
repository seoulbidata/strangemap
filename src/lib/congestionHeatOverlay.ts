import type { CongestionBoundaries } from "@/lib/placeCongestion";

const TO_RADIANS = Math.PI / 180;

function mercatorY(latitude: number) {
  return Math.asinh(Math.tan(latitude * TO_RADIANS)) / TO_RADIANS;
}

function latitudeAt(y: number) {
  return Math.atan(Math.sinh(y * TO_RADIANS)) / TO_RADIANS;
}

/** A uniform area mask blurred at the edges. The source provides one level per area. */
export function renderCongestionHeat(
  rings: CongestionBoundaries[string],
  heatColor: string,
  haloColor: string,
) {
  const projected = rings.map((ring) => ring.map(([lng, lat]) => [lng, mercatorY(lat)] as const));
  const points = projected.flat();
  if (!points.length) return null;

  const west = Math.min(...points.map(([x]) => x));
  const east = Math.max(...points.map(([x]) => x));
  const south = Math.min(...points.map(([, y]) => y));
  const north = Math.max(...points.map(([, y]) => y));
  const span = Math.max(east - west, north - south);
  if (!Number.isFinite(span) || span <= 0) return null;

  const scale = 480 / span;
  const width = (east - west) * scale;
  const height = (north - south) * scale;
  const blur = Math.min(28, Math.max(8, Math.min(width, height) * 0.14));
  const padding = Math.ceil(blur * 3);

  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width) + padding * 2;
  canvas.height = Math.ceil(height) + padding * 2;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const path = new Path2D();
  for (const ring of projected) {
    ring.forEach(([x, y], index) => {
      const px = (x - west) * scale + padding;
      const py = (north - y) * scale + padding;
      if (index === 0) path.moveTo(px, py);
      else path.lineTo(px, py);
    });
    path.closePath();
  }

  // Move the sharp fill off the canvas. Only its feathered shadow lands on the map.
  context.translate(-canvas.width, 0);
  context.shadowOffsetX = canvas.width;
  context.fillStyle = "#fff";
  context.shadowColor = haloColor;
  context.shadowBlur = blur * 2.25;
  context.globalAlpha = 0.52;
  context.fill(path, "evenodd");
  context.shadowColor = heatColor;
  context.shadowBlur = blur;
  context.globalAlpha = 0.68;
  context.fill(path, "evenodd");

  return {
    url: canvas.toDataURL("image/png"),
    west: west - padding / scale,
    east: west + (canvas.width - padding) / scale,
    south: latitudeAt(north - (canvas.height - padding) / scale),
    north: latitudeAt(north + padding / scale),
  };
}
