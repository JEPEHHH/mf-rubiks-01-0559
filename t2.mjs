import { readFileSync } from 'node:fs';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
initTables();
const cube = Cube.fromFacelets(readFileSync(process.argv[2],'utf8').trim());
const L=Number(process.argv[3]), N=Number(process.argv[4]);
const t0=Date.now();
const r = solve(cube, { maxLength: L, nodes: N });
console.log('L',L,'moves', (r.moves||[]).length, 'nodes', r.nodes, 'ms', Date.now()-t0);
