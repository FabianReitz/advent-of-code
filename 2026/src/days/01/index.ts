import type { Part } from '../../types/part.ts';

const parse = (input: string) => input.trim().split('\n').map(Number);

export const part1: Part = (input) => {
  const rows = parse(input);
  const counts = new Map<number, number>();

  for (const line of rows) {
    counts.set(line, (counts.get(line) ?? 0) + 1);
  }

  const topThree = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([line]) => line);

  console.log('Top three IDs: ' + topThree);

  const product = topThree[0]! * topThree[1]! * topThree[2]!;
  console.log(`Product of top three IDs: ${product}`);
  return product;
};

export const part2: Part = (input) => {
  const rows = parse(input);
  const counts = new Map<number, number>();

  for (const line of rows) {
    counts.set(line, (counts.get(line) ?? 0) - 1);
  }

  const bottomThree = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([line]) => line);

  console.log('Top three IDs: ' + bottomThree);

  const product = bottomThree[0]! * bottomThree[1]! * bottomThree[2]!;
  console.log(`Product of top three IDs: ${product}`);
  return product;
};
