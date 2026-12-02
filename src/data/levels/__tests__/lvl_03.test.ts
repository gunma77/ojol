import { describe, expect, it } from '@jest/globals';

import level03Data from '../lvl_03.json';
import { level03 } from '..';
import { compileProgram } from '../../../engine/compiler/compile';
import { scoreResult } from '../../../engine/scoring';

const referenceSolution = `maju(1)
jika (adaJalanDiDepan) {
  maju(1)
  belokKiri()
  maju(1)
} jikaTidak {
  belokKiri()
  maju(1)
  belokKanan()
  maju(1)
}`;

const routeASolution = `maju(2)
belokKiri()
maju(1)`;

const routeBSolution = `maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)`;

const variants = level03Data.variants.map(({ id }) => id);

describe('level 3 branching map', () => {
  it('passes level validation through the compiler', () => {
    const result = compileProgram(referenceSolution, level03);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
  });

  it('runs the reference solution to the goal in both variants', () => {
    const result = compileProgram(referenceSolution, level03);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs.map(({ variantId }) => variantId)).toEqual(variants);
    expect(
      result.runs.every(
        ({ status, reachedGoal, finalNode }) =>
          status === 'FINISHED' && reachedGoal && finalNode === level03.goal,
      ),
    ).toBe(true);
  });

  it('requires the branch choice because each fixed route fails in one variant', () => {
    const routeAResult = compileProgram(routeASolution, level03);
    const routeBResult = compileProgram(routeBSolution, level03);

    expect(routeAResult.ok).toBe(true);
    if (routeAResult.ok) {
      expect(routeAResult.success).toBe(false);
      expect(routeAResult.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(routeAResult, level03)).toBe(0);
    }

    expect(routeBResult.ok).toBe(true);
    if (routeBResult.ok) {
      expect(routeBResult.success).toBe(false);
      expect(routeBResult.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(routeBResult, level03)).toBe(0);
    }
  });

  it('awards three stars to the reference solution at optimal LOC', () => {
    const result = compileProgram(referenceSolution, level03);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.loc).toBe(10);
    expect(scoreResult(result, level03)).toBe(3);
  });
});
