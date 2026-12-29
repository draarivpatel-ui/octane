import { readFileSync } from 'node:fs';
const r = JSON.parse(readFileSync(process.argv[2], 'utf8'));
console.log('SUMMARY', process.argv[3], 'files', r.testResults.length, 'total', r.numTotalTests, 'passed', r.numPassedTests, 'failed', r.numFailedTests, 'pending', r.numPendingTests, 'todo', r.numTodoTests);
const bad = new Set();
for (const f of r.testResults) {
  const n = f.name.replace(process.cwd() + '/', '');
  const a = f.assertionResults.filter((x) => x.status === 'failed');
  for (const x of a) console.log('FAILED', process.argv[3], n, '::', x.fullName, '::', (x.failureMessages[0] || '').split('\n')[0].slice(0, 130));
  if (f.status === 'failed' && !a.length) console.log('FAILEDFILE', process.argv[3], n, '::', (f.message || '').split('\n')[0].slice(0, 160));
  if (f.status === 'failed' || a.length) bad.add(n);
}
for (const n of bad) console.log('BADFILE', n);
