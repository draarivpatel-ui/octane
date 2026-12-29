import { Keyed, Unkeyed } from './fx.js';
import { renderToString } from 'octane/server';
const run = (C) => { let h; for (let i = 0; i < 300; i++) h = renderToString(C, {}).html; const t = [];
  for (let r = 0; r < 15; r++) { const s = process.hrtime.bigint(); for (let i = 0; i < 100; i++) h = renderToString(C, {}).html; t.push(Number(process.hrtime.bigint() - s) / 100 / 1e6); }
  t.sort((a, b) => a - b); return { ms: t[7], bytes: h.length, extra: h.includes('createElement') }; };
const which = process.argv[2] === 'U' ? Unkeyed : Keyed;
const r = run(which); console.log(JSON.stringify({ side: process.argv[3], page: process.argv[2], ms: +r.ms.toFixed(4), bytes: r.bytes }));
