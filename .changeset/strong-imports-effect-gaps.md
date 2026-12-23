---
'octane': patch
'@octanejs/app-core': patch
'@octanejs/rspack-plugin': patch
---

`compiler.strongImports` reports a resource acquired by a function an imported hook calls inside its effect, a cleanup an async effect returns and never runs, a prop an imported helper mutates during lazy initialization, a state tuple an imported helper mutates, and `flushSync` in a cleanup that is an imported function.
