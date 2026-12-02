import { describe, expect, it } from '@jest/globals';

import { level05 } from '..';
import { compileProgram } from '../../../engine/compiler/compile';
import { scoreResult } from '../../../engine/scoring';

const referenceSolution = `maju(1)
ulang(3) {
  belokKiri()
  maju(1)
  belokKanan()
  maju(1)
}`;

const solutionWithoutRepeat = `maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)
belokKiri()
maju(1)
belokKanan()
maju(1)`;

describe('level 5 repeat map', () => {
  it('passes level validation through the compiler', () => {
    const result = compileProgram(referenceSolution, level05);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs).toHaveLength(1);
    expect(result.runs[0].variantId).toBe('utama');
  });

  it('runs the reference solution to the goal', () => {
    const result = compileProgram(referenceSolution, level05);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs[0].status).toBe('FINISHED');
    expect(result.runs[0].reachedGoal).toBe(true);
    expect(result.runs[0].finalNode).toBe(level05.goal);
    expect(result.loc).toBe(level05.optimal_loc);
    expect(scoreResult(result, level05)).toBe(3);
  });

  it('also allows the route to be written without repeat', () => {
    const result = compileProgram(solutionWithoutRepeat, level05);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.success).toBe(true);
    expect(result.runs[0].crashed).toBe(false);
    expect(result.runs[0].reachedGoal).toBe(true);
    expect(result.runs[0].finalNode).toBe(level05.goal);
    expect(scoreResult(result, level05)).toBe(1);
  });
});
