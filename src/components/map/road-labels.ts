import bandungRoadData from '@/data/maps/bandung-roads.json';
import type { LevelData } from '@/engine/compiler/types';

interface StreetFeature {
  properties: { highway?: string; name?: string };
  geometry: { coordinates: number[][] };
}

export interface RoadLabel {
  name: string;
  coordinate: [number, number];
}

const streets = bandungRoadData.features as StreetFeature[];
const highwayPriority: Record<string, number> = {
  primary: 0,
  secondary: 1,
  tertiary: 2,
  residential: 3,
  living_street: 4,
  unclassified: 5,
};
const maxNearbyRoadLabels = 8;

export function getNearbyRoadLabels(level: LevelData): RoadLabel[] {
  const coordinates = Object.values(level.nodes);
  const longitudes = coordinates.map(([longitude]) => longitude);
  const latitudes = coordinates.map(([, latitude]) => latitude);
  const center: [number, number] = [
    (Math.min(...longitudes) + Math.max(...longitudes)) / 2,
    (Math.min(...latitudes) + Math.max(...latitudes)) / 2,
  ];
  const span = Math.max(
    Math.max(...longitudes) - Math.min(...longitudes),
    Math.max(...latitudes) - Math.min(...latitudes),
  );
  const padding = Math.max(span * 0.8, 0.0018);
  const routeNames = new Set(level.edges.map((edge) => edge.name).filter(Boolean));
  const candidates = new Map<string, { label: RoadLabel; priority: number; distance: number }>();

  for (const street of streets) {
    const name = street.properties.name;
    const priority = highwayPriority[street.properties.highway ?? ''];
    if (!name || routeNames.has(name) || priority === undefined) {
      continue;
    }

    const line = street.geometry.coordinates;
    const point = line[Math.floor(line.length / 2)];
    if (!point || !Number.isFinite(point[0]) || !Number.isFinite(point[1])) {
      continue;
    }

    const [longitude, latitude] = point;
    if (
      Math.abs(longitude - center[0]) > padding ||
      Math.abs(latitude - center[1]) > padding
    ) {
      continue;
    }

    const distance = (longitude - center[0]) ** 2 + (latitude - center[1]) ** 2;
    const current = candidates.get(name);
    if (
      current &&
      (current.priority < priority ||
        (current.priority === priority && current.distance <= distance))
    ) {
      continue;
    }

    candidates.set(name, {
      label: { name, coordinate: [longitude, latitude] },
      priority,
      distance,
    });
  }

  return [...candidates.values()]
    .sort((a, b) => a.priority - b.priority || a.distance - b.distance)
    .slice(0, maxNearbyRoadLabels)
    .map(({ label }) => label);
}
