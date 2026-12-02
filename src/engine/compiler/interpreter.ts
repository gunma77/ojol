import {
  type Condition,
  type LevelData,
  type LevelVariant,
  type Program,
  type RoadEdge,
  type RunStatus,
  type RunSummary,
  type Statement,
  type TrajectoryStep,
} from './types';

const TURN_DEGREES = 90;
const ROAD_DIRECTION_TOLERANCE = 45;
const DEFAULT_MAX_STATEMENTS = 500;
const EMPTY_CLOSED_EDGES: ReadonlySet<string> = new Set();

function normalizeBearing(bearing: number) {
  return ((bearing % 360) + 360) % 360;
}

export function angularDistance(first: number, second: number) {
  const difference = Math.abs(normalizeBearing(first) - normalizeBearing(second));
  return Math.min(difference, 360 - difference);
}

export function findEdge(
  edges: RoadEdge[],
  from: string,
  targetBearing: number,
  closedEdges: ReadonlySet<string> = EMPTY_CLOSED_EDGES,
) {
  return edges
    .filter(
      (edge) =>
        edge.from === from && !closedEdges.has(`${edge.from}->${edge.to}`),
    )
    .map((edge) => ({
      edge,
      difference: angularDistance(edge.bearing, targetBearing),
    }))
    .filter(({ difference }) => difference <= ROAD_DIRECTION_TOLERANCE)
    .sort((first, second) => first.difference - second.difference)[0]?.edge;
}

export function interpret(
  program: Program,
  level: LevelData,
  variant: LevelVariant = { id: 'utama', closed: [] },
): RunSummary {
  const maxStatements = level.max_statements ?? DEFAULT_MAX_STATEMENTS;
  const closedEdges = new Set(
    variant.closed.map(([from, to]) => `${from}->${to}`),
  );

  let nodeId = level.start.node;
  let bearing = normalizeBearing(level.start.bearing);
  let status: RunStatus = 'FINISHED';
  let crashed = false;
  let limitLine: number | undefined;
  let statementsExecuted = 0;
  const trajectory: TrajectoryStep[] = [];

  const addStep = (
    action: TrajectoryStep['action'],
    line: number,
    geometry?: [number, number][],
  ) => {
    trajectory.push({
      stepIndex: trajectory.length,
      action,
      coordinate: level.nodes[nodeId],
      geometry,
      bearing,
      nodeId,
      line,
    });
  };

  const checkCondition = (condition: Condition): boolean => {
    if (condition === 'diTujuan') {
      return nodeId === level.goal;
    }
    if (condition === 'belumDiTujuan') {
      return nodeId !== level.goal;
    }

    let checkBearing = bearing;
    if (condition === 'adaJalanDiKiri') {
      checkBearing = normalizeBearing(bearing - TURN_DEGREES);
    } else if (condition === 'adaJalanDiKanan') {
      checkBearing = normalizeBearing(bearing + TURN_DEGREES);
    }

    return findEdge(level.edges, nodeId, checkBearing, closedEdges) !== undefined;
  };

  const consumeStatement = (line: number) => {
    statementsExecuted += 1;
    if (statementsExecuted <= maxStatements) {
      return true;
    }

    status = 'LIMIT';
    limitLine = line;
    return false;
  };

  const executeStatement = (statement: Statement) => {
    if (status !== 'FINISHED' || !consumeStatement(statement.line)) {
      return;
    }

    if (statement.type === 'CallExpression') {
      if (statement.name === 'belokKanan') {
        bearing = normalizeBearing(bearing + TURN_DEGREES);
        addStep('TURN', statement.line);
        return;
      }

      if (statement.name === 'belokKiri') {
        bearing = normalizeBearing(bearing - TURN_DEGREES);
        addStep('TURN', statement.line);
        return;
      }

      if (statement.name === 'putarBalik') {
        bearing = normalizeBearing(bearing + 180);
        addStep('TURN', statement.line);
        return;
      }

      const targetBearing =
        statement.name === 'mundur' ? normalizeBearing(bearing + 180) : bearing;
      const distance = statement.arguments[0];

      for (let step = 0; step < distance; step += 1) {
        const edge = findEdge(level.edges, nodeId, targetBearing, closedEdges);

        if (!edge) {
          addStep('CRASH', statement.line);
          status = 'CRASH';
          crashed = true;
          break;
        }

        nodeId = edge.to;
        addStep('MOVE', statement.line, edge.geometry);
      }
    } else if (statement.type === 'IfStatement') {
      if (checkCondition(statement.condition)) {
        executeBlock(statement.consequent);
      } else if (statement.alternate) {
        executeBlock(statement.alternate);
      }
    } else if (statement.type === 'RepeatStatement') {
      for (let i = 0; i < statement.count; i += 1) {
        if (status !== 'FINISHED') {
          break;
        }
        executeBlock(statement.body);
      }
    } else if (statement.type === 'WhileStatement') {
      while (status === 'FINISHED' && checkCondition(statement.condition)) {
        if (!consumeStatement(statement.line)) {
          break;
        }
        executeBlock(statement.body);
      }
    }
  };

  const executeBlock = (statements: Statement[]) => {
    for (const statement of statements) {
      if (status !== 'FINISHED') {
        break;
      }
      executeStatement(statement);
    }
  };

  executeBlock(program.body);

  return {
    variantId: variant.id,
    ...(variant.reason !== undefined ? { reason: variant.reason } : {}),
    status,
    trajectory,
    finalNode: nodeId,
    finalBearing: bearing,
    reachedGoal: status === 'FINISHED' && nodeId === level.goal,
    crashed,
    ...(limitLine !== undefined ? { limitLine } : {}),
  };
}
