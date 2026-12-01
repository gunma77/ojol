import { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import bandungRoadData from '@/data/maps/bandung-roads.json';
import type { LevelData } from '@/engine/compiler/types';

import { PopPressable as Pressable } from '../audio/pop-sound';
import { getNearbyRoadLabels } from './road-labels';

interface RoadMapProps {
  level: LevelData;
  coordinate: [number, number];
  bearing: number;
  movementPath: [number, number][] | null;
  runSequence: number;
}

interface StreetFeature {
  properties: { highway?: string; name?: string };
  geometry: { coordinates: number[][] };
}

const streets: StreetFeature[] = bandungRoadData.features;
const svgWidth = 1000;
const svgHeight = 600;
const metersPerDegree = 111320;

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      '<': '&lt;',
      '>': '&gt;',
      '&': '&amp;',
      "'": '&apos;',
      '"': '&quot;',
    };
    return entities[character];
  });
}

function toPath(coordinates: [number, number][], project: (point: [number, number]) => [number, number]) {
  return coordinates
    .map((coordinate, index) => {
      const [x, y] = project(coordinate);
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function toCoordinate(position: number[]): [number, number] | null {
  const [longitude, latitude] = position;
  return Number.isFinite(longitude) && Number.isFinite(latitude)
    ? [longitude, latitude]
    : null;
}

function createMapSvg(
  level: LevelData,
  coordinate: [number, number],
  bearing: number,
  project: (point: [number, number]) => [number, number],
) {
  const routeEdges = level.edges.map((edge) => ({
    name: edge.name,
    coordinates: edge.geometry ?? [level.nodes[edge.from], level.nodes[edge.to]],
  }));
  const routeCoordinates = routeEdges.flatMap((edge) => edge.coordinates);
  const [motorX, motorY] = project(coordinate);
  const roadLines = streets.flatMap((street) => {
    const coordinates = street.geometry.coordinates
      .map(toCoordinate)
      .filter((point): point is [number, number] => point !== null);
    if (coordinates.length < 2) {
      return [];
    }
    const points = coordinates.map(project);
    const minX = Math.min(...points.map(([x]) => x));
    const maxX = Math.max(...points.map(([x]) => x));
    const minY = Math.min(...points.map(([, y]) => y));
    const maxY = Math.max(...points.map(([, y]) => y));
    if (maxX < 0 || minX > svgWidth || maxY < 0 || minY > svgHeight) {
      return [];
    }
    const width = street.properties.highway === 'primary' || street.properties.highway === 'secondary'
      ? 3.5
      : 2;
    return [
      `<path d="${toPath(coordinates, project)}" fill="none" stroke="#b8c4c2" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`,
    ];
  });
  const routeLines = routeEdges.map(
    (edge) =>
      `<path d="${toPath(edge.coordinates, project)}" fill="none" stroke="#177245" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  );
  const roadNames = new Set<string>();
  const roadLabels = routeEdges.flatMap((edge) => {
    if (!edge.name || roadNames.has(edge.name)) {
      return [];
    }
    roadNames.add(edge.name);
    const [x, y] = project(edge.coordinates[Math.floor(edge.coordinates.length / 2)]);
    return [
      `<text x="${x}" y="${y - 10}" text-anchor="middle" fill="#435148" font-family="sans-serif" font-size="16" font-weight="700" paint-order="stroke" stroke="#fff" stroke-width="5">${escapeXml(edge.name)}</text>`,
    ];
  });
  const nearbyRoadLabels = getNearbyRoadLabels(level).map(({ name, coordinate }) => {
    const [x, y] = project(coordinate);
    return `<text x="${x}" y="${y - 8}" text-anchor="middle" fill="#59665f" font-family="sans-serif" font-size="22" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="6">${escapeXml(name)}</text>`;
  });
  const placeMarkers = Object.entries(level.nodes).map(([nodeId, position]) => {
    const [x, y] = project(position);
    const isStart = nodeId === level.start.node;
    const isGoal = nodeId === level.goal;
    const label = isStart ? level.start_label : isGoal ? level.goal_label : nodeId;
    const color = isGoal ? '#177245' : isStart ? '#f97316' : '#ffffff';
    const textColor = '#26332d';
    return `<circle cx="${x}" cy="${y}" r="8" fill="${color}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y - 15}" text-anchor="middle" fill="${textColor}" font-family="sans-serif" font-size="14" font-weight="700" paint-order="stroke" stroke="#fff" stroke-width="5">${escapeXml(label)}</text>`;
  });
  const routeBounds = routeCoordinates.map(project);
  const visibleRoute = routeBounds.some(([x, y]) => x >= 0 && x <= svgWidth && y >= 0 && y <= svgHeight);

  const motorMarker = `<g transform="translate(${motorX} ${motorY})"><g transform="rotate(${bearing})"><circle r="20" fill="#fff" stroke="#f97316" stroke-width="3"/><rect x="-3" y="-16" width="6" height="6" rx="3" fill="#263238"/><rect x="-3" y="10" width="6" height="6" rx="3" fill="#263238"/><path d="M-5-10h10l4 5v10l-4 5H-5l-4-5V-5z" fill="#177245" stroke="#fff" stroke-width="1.5"/><rect x="-5" y="-4" width="10" height="7" rx="2" fill="#f97316"/><path d="M-6-9l-7-4m19 4 7-4" fill="none" stroke="#263238" stroke-width="2" stroke-linecap="round"/></g></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}"><rect width="100%" height="100%" fill="#f3f5f2"/>${roadLines.join('')}${routeLines.join('')}${nearbyRoadLabels.join('')}${roadLabels.join('')}${placeMarkers.join('')}${visibleRoute ? motorMarker : ''}</svg>`;
}

export function RoadMap({ level, coordinate, bearing }: RoadMapProps) {
  const [zoom, setZoom] = useState(1);
  const mapImage = useMemo(() => {
    const routeCoordinates = level.edges.flatMap((edge) =>
      edge.geometry ?? [level.nodes[edge.from], level.nodes[edge.to]],
    );
    const centerLongitude =
      (Math.min(...routeCoordinates.map(([longitude]) => longitude)) +
        Math.max(...routeCoordinates.map(([longitude]) => longitude))) /
      2;
    const centerLatitude =
      (Math.min(...routeCoordinates.map(([, latitude]) => latitude)) +
        Math.max(...routeCoordinates.map(([, latitude]) => latitude))) /
      2;
    const longitudeScale = Math.cos((centerLatitude * Math.PI) / 180);
    const xMeters = routeCoordinates.map(
      ([longitude]) => (longitude - centerLongitude) * metersPerDegree * longitudeScale,
    );
    const yMeters = routeCoordinates.map(
      ([, latitude]) => (latitude - centerLatitude) * metersPerDegree,
    );
    const spanX = Math.max(...xMeters) - Math.min(...xMeters);
    const spanY = Math.max(...yMeters) - Math.min(...yMeters);
    const paddingX = Math.max(spanX * 0.3, 80);
    const paddingY = Math.max(spanY * 0.3, 80);
    const scale = Math.min(
      (svgWidth - 80) / (spanX + paddingX * 2),
      (svgHeight - 80) / (spanY + paddingY * 2),
    );
    const project = ([longitude, latitude]: [number, number]): [number, number] => [
      svgWidth / 2 + (longitude - centerLongitude) * metersPerDegree * longitudeScale * scale,
      svgHeight / 2 - (latitude - centerLatitude) * metersPerDegree * scale,
    ];
    const svg = createMapSvg(level, coordinate, bearing, project);
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }, [bearing, coordinate, level]);
  const currentNode =
    Object.keys(level.nodes).find((node) => level.nodes[node] === coordinate) ?? 'rute';

  return (
    <View style={styles.container}>
      <View style={styles.mapViewport}>
        <Image
          accessibilityLabel={`Peta jalan untuk ${level.title}`}
          resizeMode="stretch"
          source={{ uri: mapImage }}
          style={[styles.map, { transform: [{ scale: zoom }] }]}
        />
        <View style={styles.zoomControls}>
          <Pressable
            accessibilityLabel="Perbesar peta"
            accessibilityRole="button"
            disabled={zoom >= 3}
            onPress={() => setZoom((current) => Math.min(3, current + 0.5))}
            style={styles.zoomButton}>
            <Text style={styles.zoomButtonText}>+</Text>
          </Pressable>
          <Text style={styles.zoomLabel}>{Math.round(zoom * 100)}%</Text>
          <Pressable
            accessibilityLabel="Perkecil peta"
            accessibilityRole="button"
            disabled={zoom <= 1}
            onPress={() => setZoom((current) => Math.max(1, current - 0.5))}
            style={styles.zoomButton}>
            <Text style={styles.zoomButtonText}>−</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.status}>
        <Text style={styles.mission}>{level.mission}</Text>
        <Text style={styles.position}>Motor di simpang {currentNode} · menghadap {bearing}°</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f5f2',
  },
  map: {
    flex: 1,
    width: '100%',
  },
  mapViewport: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  zoomControls: {
    position: 'absolute',
    right: 10,
    top: 10,
    alignItems: 'center',
    gap: 5,
    padding: 5,
    borderRadius: 12,
    backgroundColor: '#ffffffed',
  },
  zoomButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#e2eee6',
  },
  zoomButtonText: {
    color: '#38634d',
    fontSize: 22,
    fontWeight: '700',
  },
  zoomLabel: {
    color: '#435148',
    fontSize: 10,
    fontWeight: '700',
  },
  status: {
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  mission: {
    color: '#435148',
    fontSize: 11,
    fontWeight: '700',
  },
  position: {
    color: '#26332d',
    fontSize: 11,
  },
});
