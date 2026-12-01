import { describe, expect, it } from '@jest/globals';

import { level01 } from '@/data/levels';

import { getNearbyRoadLabels } from '../road-labels';

describe('getNearbyRoadLabels', () => {
  it('adds nearby named streets without repeating the challenge route or flooding the map', () => {
    const labels = getNearbyRoadLabels(level01);
    const routeNames = new Set(level01.edges.map((edge) => edge.name));

    expect(labels.length).toBeGreaterThan(0);
    expect(labels.length).toBeLessThanOrEqual(8);
    expect(labels.every(({ name }) => !routeNames.has(name))).toBe(true);
    expect(
      labels.every(({ coordinate }) =>
        coordinate.every((value) => Number.isFinite(value)),
      ),
    ).toBe(true);
  });
});
