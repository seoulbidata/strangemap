import type { CongestionData } from "@/app/api/places/congestion/route";

export const CONGESTION_SCALE = {
  여유: { label: "여유", color: "#15803D", bg: "#F0FDF4", order: 0, heatColor: "#26D3EA", haloColor: "#3975EC" },
  보통: { label: "보통", color: "#A16207", bg: "#FEFCE8", order: 1, heatColor: "#55D873", haloColor: "#00B6AE" },
  "약간 붐빔": { label: "혼잡", color: "#C2410C", bg: "#FFF7ED", order: 2, heatColor: "#FFBF3A", haloColor: "#D88519" },
  붐빔: { label: "매우 혼잡", color: "#B91C1C", bg: "#FFF1F2", order: 3, heatColor: "#FC493D", haloColor: "#FF9E32" },
} satisfies Record<CongestionData["level"], { label: string; color: string; bg: string; order: number; heatColor: string; haloColor: string }>;

export type CongestionBoundaries = Record<string, [longitude: number, latitude: number][][]>;
