// Rubik's Cube solver: the kit's two-phase (Kociemba as cubejs 1.3.2 ports it, MIT) driven to shorter
// answers than its first one, on a node budget so two runs answer the same bytes.
// Each instance: try 20 moves on a big node budget, fall back to 21, then 22, then the house first answer.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Node budgets (search counts, never the clock): a set's ten cubes stay well inside the wall.
const LADDER = [
  { maxLength: 20, nodes: 100_000_000 },
  { maxLength: 21, nodes: 20_000_000 },
  { maxLength: 22, nodes: 5_000_000 },
];

function answer(cube) {
  for (const step of LADDER) {
    const { moves } = solve(cube, { maxLength: step.maxLength, nodes: step.nodes });
    if (moves && moves.length) return moves;
  }
  const { moves } = solve(cube, { maxLength: 22, first: true });
  return moves ?? [];
}

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const moves = answer(cube);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
