import { readFileSync } from 'node:fs';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
initTables();
const cube = Cube.fromFacelets(readFileSync(process.argv[2],'utf8').trim());
const t0=Date.now();
const r = solve(cube, { maxLength: 22, nodes: Number(process.argv[3]||2e6) });
console.log('moves', (r.moves||[]).length, 'nodes', r.nodes, 'ms', Date.now()-t0, 'mv', (r.moves||[]).map(moveName).join(' '));
