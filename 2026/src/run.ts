import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    part: { type: 'string', short: 'p' },
  },
});

const day = positionals[0]?.padStart(2, '0');

if (!day) {
  console.error('Usage: npm run day <day> [-- --part 1|2]');
  process.exit(1);
}

const solution = await import(`./days/${day}/index.ts`);
const input = await readFile(`inputs/${day}.txt`, 'utf8');

for (const part of ['1', '2']) {
  if (values.part && values.part !== part) continue;
  const fn = solution[`part${part}`];
  if (!fn) continue;

  const start = performance.now();
  const result = fn(input);
  console.log(
    `
Part ${part}: ${result}  (${(performance.now() - start).toFixed(2)} ms)
=======
`,
  );
}
