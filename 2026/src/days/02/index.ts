import type { Part } from '../../types/part.ts';

export const part1: Part = (input) => {
  const COLORS = 'roygbv';

  const program = input
    .trim()
    .split('')
    .map((c) => COLORS.indexOf(c));

  const getDistance = (current: number, goal: number) => {
    const distance = goal - current;
    return distance <= 0 ? distance + 6 : distance;
  };

  let totalDistance = 0;
  let current = COLORS.indexOf('r');

  for (const goal of program) {
    totalDistance += getDistance(current, goal);
    current = goal;
  }

  return totalDistance;
};

export const part2: Part = (input) => {
  const COLORS = 'roygbv';

  const order = (color: number) => (6 - color) % 6;

  const program = input
    .trim()
    .split('')
    .map((c) => COLORS.indexOf(c))
    .sort((a, b) => order(a) - order(b));

  const getDistance = (current: number, goal: number) => {
    const distance = goal - current;
    return distance <= 0 ? distance + 6 : distance;
  };

  let totalDistance = 0;
  let current = COLORS.indexOf('r');

  for (const goal of program) {
    totalDistance += getDistance(current, goal);
    current = goal;
  }

  return totalDistance;
};
