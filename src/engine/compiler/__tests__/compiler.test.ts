import { describe, expect, it } from '@jest/globals';

import { level01, levels } from '../../../data/levels';
import bandungRoadData from '../../../data/maps/bandung-roads.json';
import { compileProgram, countLoc } from '../compile';
import { findEdge } from '../interpreter';
import { tokenize } from '../lexer';
import type { LevelData } from '../types';

const makeVariant = (id: string) => ({
  id,
  closed: [] as [string, string][],
});

describe('compiler engine', () => {
  const isNearOfflineRoad = (longitude: number, latitude: number) => {
    const metersPerLongitude = 111_320 * Math.cos((latitude * Math.PI) / 180);
    const toMeters = (coordinate: number[]) => [
      (coordinate[0] - longitude) * metersPerLongitude,
      (coordinate[1] - latitude) * 110_540,
    ];

    return bandungRoadData.features.some((feature) => {
      const coordinates = feature.geometry.coordinates;

      return coordinates.slice(1).some((end, index) => {
        const [startX, startY] = toMeters(coordinates[index]);
        const [endX, endY] = toMeters(end);
        const segmentX = endX - startX;
        const segmentY = endY - startY;
        const segmentLengthSquared = segmentX ** 2 + segmentY ** 2;
        const position =
          segmentLengthSquared === 0
            ? 0
            : Math.max(
                0,
                Math.min(
                  1,
                  (-(startX * segmentX + startY * segmentY)) / segmentLengthSquared,
                ),
              );
        const distance = Math.hypot(
          startX + position * segmentX,
          startY + position * segmentY,
        );

        return distance <= 5;
      });
    });
  };

  it('tokenizes commands, line breaks, comments, and blank lines', () => {
    expect(tokenize('\nmaju(3) # route\n')).toEqual([
      { type: 'NEWLINE', value: '\n', line: 1 },
      { type: 'IDENTIFIER', value: 'maju', line: 2 },
      { type: 'PUNCTUATION', value: '(', line: 2 },
      { type: 'NUMBER', value: '3', line: 2 },
      { type: 'PUNCTUATION', value: ')', line: 2 },
      { type: 'NEWLINE', value: '\n', line: 2 },
      { type: 'EOF', value: '', line: 3 },
    ]);
  });

  it('reports an unknown character on its source line', () => {
    let thrown: unknown;
    try {
      tokenize('maju(1)\n@');
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toMatchObject({ code: 'E01', line: 2 });
  });

  it('runs a valid route through the level graph', () => {
    const result = compileProgram('maju(1)', level01);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs[0].reachedGoal).toBe(true);
    expect(result.runs[0].trajectory.map((step) => step.action)).toEqual(['MOVE']);
    expect(result.runs[0].finalNode).toBe('B');
    expect(result.loc).toBe(1);
    expect(result.runs[0].trajectory[0].geometry).toHaveLength(11);
  });

  it('findEdge ignores a directed edge closed in the active variant', () => {
    expect(
      findEdge(level01.edges, 'A', 90, new Set(['A->B'])),
    ).toBeUndefined();
  });

  it('uses the same closed-edge search for conditions and movement', () => {
    const levelWithClosedRoad: LevelData = {
      ...level01,
      variants: [{ id: 'closed', closed: [['A', 'B']] }],
    };
    const conditionalMove = compileProgram(
      'jika (adaJalanDiDepan) {\n  maju(1)\n}',
      levelWithClosedRoad,
    );
    const directMove = compileProgram('maju(1)', levelWithClosedRoad);

    expect(conditionalMove.ok).toBe(true);
    if (conditionalMove.ok) {
      expect(conditionalMove.runs[0].status).toBe('FINISHED');
      expect(conditionalMove.runs[0].trajectory).toHaveLength(0);
    }

    expect(directMove.ok).toBe(true);
    if (directMove.ok) {
      expect(directMove.runs[0].status).toBe('CRASH');
      expect(directMove.runs[0].trajectory.at(-1)).toMatchObject({
        action: 'CRASH',
        nodeId: 'A',
      });
    }
  });

  it('runs the Bandung OSM routes and preserves road geometry in each movement', () => {
    const scripts: Record<string, string> = {
      lvl_01: 'maju(1)',
      lvl_02: 'maju(1)\nbelokKiri()\nmaju(1)',
      lvl_03: `maju(1)
jika (adaJalanDiDepan) {
  maju(1)
  belokKiri()
  maju(1)
} jikaTidak {
  belokKiri()
  maju(1)
  belokKanan()
  maju(1)
}`,
      lvl_04: `maju(2)
jika (adaJalanDiDepan) {
  maju(1)
  belokKanan()
  maju(1)
} jikaTidak {
  jika (adaJalanDiKiri) {
    belokKiri()
    maju(1)
    belokKanan()
    maju(1)
    belokKanan()
    maju(2)
  } jikaTidak {
    belokKanan()
    maju(1)
  }
}`,
      lvl_05: `maju(1)
ulang(3) {
  belokKiri()
  maju(1)
  belokKanan()
  maju(1)
}`,
      lvl_06: `selama (belumDiTujuan) {
  jika (adaJalanDiDepan) {
    maju(1)
  } jikaTidak {
    jika (adaJalanDiKiri) {
      belokKiri()
    } jikaTidak {
      belokKanan()
    }
  }
}`,
    };

    for (const level of levels) {
      const result = compileProgram(scripts[level.level_id], level);

      if (!result.ok) {
        throw new Error(`${level.level_id}: ${result.error.message}`);
      }
      expect(result.success).toBe(true);
      expect(result.runs.every((run) => run.reachedGoal && run.finalNode === level.goal)).toBe(true);
      for (const run of result.runs) {
        expect(
          run.trajectory
            .filter((step) => step.action === 'MOVE')
            .every((step) => (step.geometry?.length ?? 0) >= 2),
        ).toBe(true);
      }
      for (const edge of level.edges) {
        for (const [longitude, latitude] of edge.geometry ?? []) {
          if (!isNearOfflineRoad(longitude, latitude)) {
            throw new Error(
              `${level.level_id} ${edge.name} is more than 5m from OSM roads at ${longitude},${latitude}`,
            );
          }
        }
      }
    }
  });

  it('reports line-aware errors for unknown commands and invalid movement values', () => {
    const unknownCommand = compileProgram('maju(1)\nMaju(2)', level01);
    const invalidDistance = compileProgram('mundur(100)', level01);

    expect(unknownCommand.ok).toBe(false);
    expect(invalidDistance.ok).toBe(false);
    if (!unknownCommand.ok && !invalidDistance.ok) {
      expect(unknownCommand.error.line).toBe(2);
      expect(unknownCommand.error.code).toBe('E02');
      expect(invalidDistance.error.code).toBe('E06');
    }
  });

  it('validates variant count, unique IDs, closed edges, and reasons', () => {
    const emptyVariants: LevelData = {
      ...level01,
      variants: [],
    };
    const tooManyVariants: LevelData = {
      ...level01,
      variants: ['one', 'two', 'three', 'four'].map(makeVariant),
    };
    const duplicateIds: LevelData = {
      ...level01,
      variants: [makeVariant('same'), makeVariant('same')],
    };
    const unknownClosedEdge: LevelData = {
      ...level01,
      variants: [{ id: 'closed', closed: [['A', 'missing']] }],
    };
    const invalidReason: LevelData = {
      ...level01,
      variants: [makeVariant('reason')],
    };
    Reflect.set(invalidReason.variants![0], 'reason', 123);
    const invalidClosedList: LevelData = {
      ...level01,
      variants: [makeVariant('closed-list')],
    };
    Reflect.set(invalidClosedList.variants![0], 'closed', null);
    const invalidId: LevelData = {
      ...level01,
      variants: [makeVariant('invalid-id')],
    };
    Reflect.set(invalidId.variants![0], 'id', 123);

    for (const invalidLevel of [
      emptyVariants,
      tooManyVariants,
      duplicateIds,
      unknownClosedEdge,
      invalidReason,
      invalidClosedList,
      invalidId,
    ]) {
      const result = compileProgram('maju(1)', invalidLevel);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.code).toBe('E10');
      }
    }
  });

  it('accepts three valid variants', () => {
    const result = compileProgram('maju(1)', {
      ...level01,
      variants: ['one', 'two', 'three'].map(makeVariant),
    });

    expect(result.ok).toBe(true);
  });

  it('requires one statement per line and enforces the execution limit', () => {
    const sameLine = compileProgram('maju(1); belokKanan()', level01);
    const overLimit = compileProgram('maju(1)\nbelokKanan()', {
      ...level01,
      max_statements: 1,
    });

    expect(sameLine.ok).toBe(false);
    if (!sameLine.ok) {
      expect(sameLine.error.code).toBe('E08');
    }
    expect(overLimit.ok).toBe(true);
    if (overLimit.ok) {
      expect(overLimit.runs[0]).toMatchObject({
        status: 'LIMIT',
        limitLine: 2,
        finalNode: 'B',
        trajectory: [{ action: 'MOVE', nodeId: 'B' }],
      });
    }
  });

  it('applies the statement limit independently to each variant', () => {
    const result = compileProgram('maju(1)', {
      ...level01,
      max_statements: 1,
      variants: [makeVariant('one'), makeVariant('two')],
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.success).toBe(true);
      expect(result.runs.map(({ status }) => status)).toEqual([
        'FINISHED',
        'FINISHED',
      ]);
    }
  });

  it('stops at a road gap and keeps the last valid position', () => {
    const result = compileProgram('putarBalik()\nmaju(1)', level01);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.runs[0].crashed).toBe(true);
    expect(result.runs[0].status).toBe('CRASH');
    expect(result.runs[0].trajectory.at(-1)).toMatchObject({
      action: 'CRASH',
      nodeId: 'A',
    });
  });

  it('counts only lines containing statements', () => {
    expect(countLoc('maju(1); # one\n\n# note\nbelokKanan()')).toBe(2);
  });

  it('counts nested block openers and else openers but not standalone braces', () => {
    const source = `selama (belumDiTujuan) {
  jika (adaJalanDiDepan) {
    maju(1)
  } jikaTidak {
    jika (adaJalanDiKiri) {
      belokKiri()
    } jikaTidak {
      belokKanan()
    }
  }
}`;

    expect(countLoc(source)).toBe(8);
    expect(countLoc('maju(1)\n} # close block\n# comment only')).toBe(1);
  });

  it('compiles a 50-statement program within the 100 ms target', () => {
    const script = Array.from({ length: 50 }, () => 'belokKanan()').join('\n');
    const startedAt = performance.now();
    const result = compileProgram(script, level01);

    expect(result.ok).toBe(true);
    expect(performance.now() - startedAt).toBeLessThan(100);
  });

  it('executes repeat block (ulang) and if block (jika)', () => {
    const level05: LevelData = {
      level_id: 'lvl_05',
      title: 'Perulangan Pasti (ulang)',
      mission: 'Test route',
      start_label: 'Start',
      goal_label: 'Goal',
      allowed_commands: ['maju', 'belokKanan', 'belokKiri'],
      optimal_loc: 4,
      start: { node: 'A', bearing: 90 },
      goal: 'D',
      nodes: {
        A: [107.607, -6.9215] as [number, number],
        B: [107.608, -6.9215] as [number, number],
        C: [107.609, -6.9215] as [number, number],
        D: [107.610, -6.9215] as [number, number],
      },
      edges: [
        { from: 'A', to: 'B', bearing: 90 },
        { from: 'B', to: 'C', bearing: 90 },
        { from: 'C', to: 'D', bearing: 90 },
      ],
    };
    const result = compileProgram('ulang(3) {\n maju(1)\n}', level05);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs[0].reachedGoal).toBe(true);
    expect(result.runs[0].finalNode).toBe('D');
  });

  it('evaluates belumDiTujuan as the inverse of diTujuan', () => {
    const level: LevelData = {
      level_id: 'condition_test',
      title: 'Condition test',
      mission: 'Test destination condition',
      start_label: 'Start',
      goal_label: 'Goal',
      allowed_commands: ['maju'],
      optimal_loc: 1,
      start: { node: 'A', bearing: 90 },
      goal: 'B',
      nodes: {
        A: [107.607, -6.9215] as [number, number],
        B: [107.608, -6.9215] as [number, number],
      },
      edges: [
        { from: 'A', to: 'B', bearing: 90 },
        { from: 'B', to: 'A', bearing: 270 },
      ],
    };
    const beforeGoal = compileProgram(
      'selama (belumDiTujuan) {\n  maju(1)\n}',
      level,
    );
    const alreadyAtGoal = compileProgram(
      'selama (belumDiTujuan) {\n  maju(1)\n}',
      { ...level, start: { node: 'B', bearing: 90 } },
    );

    expect(beforeGoal.ok).toBe(true);
    if (!beforeGoal.ok) {
      return;
    }
    expect(beforeGoal.runs[0].reachedGoal).toBe(true);
    expect(beforeGoal.runs[0].finalNode).toBe('B');
    expect(beforeGoal.runs[0].trajectory).toHaveLength(1);

    expect(alreadyAtGoal.ok).toBe(true);
    if (!alreadyAtGoal.ok) {
      return;
    }
    expect(alreadyAtGoal.runs[0].reachedGoal).toBe(true);
    expect(alreadyAtGoal.runs[0].finalNode).toBe('B');
    expect(alreadyAtGoal.runs[0].trajectory).toHaveLength(0);
  });

  it('prevents infinite loops during execution', () => {
    const script = 'selama(adaJalanDiDepan) {\n belokKanan()\n belokKiri()\n}';
    const result = compileProgram(script, level01);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.runs[0].status).toBe('LIMIT');
      expect(result.runs[0].limitLine).toBe(2);
    }
  });
});
