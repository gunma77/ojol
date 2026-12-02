import { describe, expect, it, test } from '@jest/globals';

import level06Data from '../lvl_06.json';
import { level06 } from '..';
import { compileProgram } from '../../../engine/compiler/compile';
import { scoreResult } from '../../../engine/scoring';

const commonPrefix = `maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)
belokKiri()
maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)`;

const referenceSolution = `selama (belumDiTujuan) {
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

const noIfP1Solution = `${commonPrefix}
maju(1)
belokKiri()
maju(1)`;

const noIfP2Solution = `${commonPrefix}
belokKiri()
maju(1)
belokKanan()
maju(1)`;

const oneIfSolution = `${commonPrefix}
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

const variants = level06Data.variants.map(({ id }) => id);

describe('level 6 while map', () => {
  it('passes level validation through the compiler', () => {
    const result = compileProgram(referenceSolution, level06);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
  });

  it('runs the reference solution to the goal in both variants', () => {
    expect(variants).toEqual(['v1', 'v2']);
    const result = compileProgram(referenceSolution, level06);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs.map(({ variantId }) => variantId)).toEqual(variants);
    expect(
      result.runs.every(
        ({ status, reachedGoal, finalNode }) =>
          status === 'FINISHED' && reachedGoal && finalNode === level06.goal,
      ),
    ).toBe(true);
    expect(result.loc).toBe(level06.optimal_loc);
    expect(scoreResult(result, level06)).toBe(3);
  });

  it('requires a branch choice because fixed routes fail in one variant', () => {
    const p1Result = compileProgram(noIfP1Solution, level06);
    const p2Result = compileProgram(noIfP2Solution, level06);

    expect(p1Result.ok).toBe(true);
    if (p1Result.ok) {
      expect(p1Result.success).toBe(false);
      expect(p1Result.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(p1Result, level06)).toBe(0);
    }

    expect(p2Result.ok).toBe(true);
    if (p2Result.ok) {
      expect(p2Result.success).toBe(false);
      expect(p2Result.runs.some(({ reachedGoal }) => !reachedGoal)).toBe(true);
      expect(scoreResult(p2Result, level06)).toBe(0);
    }
  });

  it('allows one if statement to handle both variants', () => {
    const result = compileProgram(oneIfSolution, level06);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(
      result.runs.every(
        ({ crashed, reachedGoal, finalNode }) =>
          !crashed && reachedGoal && finalNode === level06.goal,
      ),
    ).toBe(true);
    expect(scoreResult(result, level06)).toBe(1);
  });

  it('documents fixed repeat counts that reach the goal in both variants', () => {
    // `ulang(n)` reaches G in both variants for n = 15, 20, 91, and 92; keep it disallowed.
    const successByVariant = new Map(
      variants.map((variantId) => [variantId, new Set<number>()]),
    );

    for (let count = 1; count <= 99; count += 1) {
      const fixedRepeatSolution = referenceSolution.replace(
        'selama (belumDiTujuan)',
        `ulang(${count})`,
      );
      const result = compileProgram(fixedRepeatSolution, level06);

      if (result.ok) {
        for (const run of result.runs) {
          if (run.reachedGoal) {
            successByVariant.get(run.variantId)?.add(count);
          }
        }
      }
    }

    const succeedsInBoth = Array.from({ length: 99 }, (_, index) => index + 1)
      .filter((count) =>
        variants.every((variantId) => successByVariant.get(variantId)?.has(count)),
      );

    expect(succeedsInBoth).toEqual([15, 20, 91, 92]);
  });

  // penegakan allowed_controls di luar cakupan
  test.todo('rejects ulang with E11 when ulang is not an allowed control');

});
