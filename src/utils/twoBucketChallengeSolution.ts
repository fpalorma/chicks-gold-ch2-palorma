type BucketState = [number, number];

interface Step {
  action: string;
  state: BucketState;
}

 export interface SolutionSuccess {
  hasSolution: true;
  steps: string[];
  finalState: { A: number; B: number };
}

export interface SolutionFailure {
  hasSolution: false;
  message: string;
}

type SolutionResult = SolutionSuccess | SolutionFailure;

export const twoBucketChallengeSolution = (
  capA: number,
  capB: number,
  target: number
): SolutionResult => {
  if (capA <= 0 || capB <= 0) {
    return { hasSolution: false, message: "Values must be greater than zero" };
  }
  if (target <= 0) {
    return {
      hasSolution: false,
      message: `Invalid value: ${target}. Must be > 0.`,
    };
  }
  if (target > capA + capB) {
    return {
      hasSolution: false,
      message: `The sum of (${capA} + ${capB} = ${
        capA + capB
      }) is less than target.`,
    };
  }

  const maxCap = Math.max(capA, capB);
  if (target > maxCap) {
    return {
      hasSolution: false,
      message: `Impossible to measure ${target} in one bucket: max capacity is ${maxCap}.`,
    };
  }

  function gcd(x: number, y: number): number {
    x = Math.abs(x);
    y = Math.abs(y);
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  const g = gcd(capA, capB);
  if (target % g !== 0) {
    return {
      hasSolution: false,
      message: `Impossible to measure ${target} liters because it is not a multiple of GCD(${capA}, ${capB}) = ${g}.`,
    };
  }

  const start: BucketState = [0, 0];
  const queue: { state: BucketState; path: Step[] }[] = [
    { state: start, path: [] },
  ];
  const visited = new Set([start.join(",")]);

  while (queue.length > 0) {
    const {
      state: [a, b],
      path,
    } = queue.shift()!;

    if (a === target || b === target) {
      const steps = path.map(
        (p, i) =>
          `Step ${i + 1}: ${p.action} -> A=${p.state[0]}, B=${p.state[1]}`
      );
      return {
        hasSolution: true,
        steps,
        finalState: { A: a, B: b },
      };
    }

    const nexts: Step[] = [];

    nexts.push({ action: "Fill A", state: [capA, b] });

    nexts.push({ action: "Fill B", state: [a, capB] });

    nexts.push({ action: "Empty A", state: [0, b] });

    nexts.push({ action: "Empty B", state: [a, 0] });

    {
      const transfer = Math.min(a, capB - b);
      nexts.push({ action: "Pass A → B", state: [a - transfer, b + transfer] });
    }
    {
      const transfer = Math.min(b, capA - a);
      nexts.push({ action: "Pass B → A", state: [a + transfer, b - transfer] });
    }

    for (const n of nexts) {
      const key = n.state.join(",");
      if (!visited.has(key)) {
        visited.add(key);
        queue.push({
          state: n.state,
          path: [...path, n],
        });
      }
    }
  }

  return {
    hasSolution: false,
    message: "Could not find a solution.",
  };
};
