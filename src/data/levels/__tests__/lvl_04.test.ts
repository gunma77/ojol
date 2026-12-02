import { describe, expect, it } from '@jest/globals';

import level04Data from '../lvl_04.json';
import { level04 } from '..';
import { compileProgram } from '../../../engine/compiler/compile';
import { scoreResult } from '../../../engine/scoring';

const referenceSolution = `maju(1)
maju(1)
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
    maju(1)
    maju(1)
  } jikaTidak {
    belokKanan()
    maju(1)
  }
}`;

const routeWithoutIf = `maju(2)
maju(1)
belokKanan()
maju(1)`;

const oneIfSolution = `maju(2)
jika (adaJalanDiDepan) {
  maju(1)
  belokKanan()
  maju(1)
} jikaTidak {
  belokKiri()
  maju(1)
  belokKanan()
  maju(1)
  belokKanan()
  maju(2)
}`;

const variants = level04Data.variants.map(({ id }) => id);

describe('level 4 nested branching map', () => {
  it('passes level validation through the compiler', () => {
    const result = compileProgram(referenceSolution, level04);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
  });

  it('runs the reference solution to the goal in all variants', () => {
    expect(variants).toEqual([
      'lewat-depan',
      'lewat-kiri',
      'lewat-kanan',
    ]);
    const result = compileProgram(referenceSolution, level04);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs.map(({ variantId }) => variantId)).toEqual(variants);
    expect(
      result.runs.every(
        ({ status, reachedGoal, finalNode }) =>
          status === 'FINISHED' && reachedGoal && finalNode === level04.goal,
      ),
    ).toBe(true);
  });

  it('requires nested branching to handle every variant', () => {
    const noIfResult = compileProgram(routeWithoutIf, level04);
    expect(noIfResult.ok).toBe(true);
    if (noIfResult.ok) {
      expect(noIfResult.success).toBe(false);
      expect(noIfResult.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(noIfResult, level04)).toBe(0);
    }

    const oneIfResult = compileProgram(oneIfSolution, level04);
    expect(oneIfResult.ok).toBe(true);
    if (oneIfResult.ok) {
      expect(oneIfResult.success).toBe(false);
      expect(oneIfResult.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(oneIfResult, level04)).toBe(0);
    }
  });

  it('awards three stars to the reference solution at optimal LOC', () => {
    const result = compileProgram(referenceSolution, level04);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.loc).toBe(level04.optimal_loc);
    expect(scoreResult(result, level04)).toBe(3);
  });
});
