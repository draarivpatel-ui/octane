import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { compile } = await import(pathToFileURL(process.cwd() + '/packages/octane/src/compiler/compile.js'));
const src = readFileSync(process.argv[2], 'utf8');
const res = compile(src, '/bench/fx.tsx', { mode: 'server' });
writeFileSync(process.argv[3], res.code);
console.log(process.argv[3], 'createElementFromConfig calls:', (res.code.match(/createElementFromConfig\(/g) || []).length, 'map:', !!res.map);
if (res.map) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let sl = 0, sc = 0, si = 0, ni = 0;
  const lines = res.map.mappings.split(';'), code = res.code.split('\n');
  lines.forEach((line, gl) => { let gc = 0; for (const seg of line.split(',')) { if (!seg) continue; const v = []; let sh = 0, x = 0;
    for (const ch of seg) { const d = chars.indexOf(ch); x += (d & 31) << sh; if (d & 32) sh += 5; else { v.push(x & 1 ? -(x >> 1) : x >> 1); x = 0; sh = 0; } }
    gc += v[0]; if (v.length > 1) { si += v[1]; sl += v[2]; sc += v[3]; if (code[gl]?.slice(gc).startsWith('_$createElementFromConfig(') || code[gl]?.slice(gc).startsWith('createElementFromConfig(')) console.log('  map', gl + 1, gc, '-> source', sl + 1, sc, src.split('\n')[sl].slice(sc, sc + 40)); } } });
}
