---
'octane': patch
---

Editor and `octane analyze` checks inherit `paths` from the tsconfig TypeScript uses for `extends`: a package `exports` target, then its `tsconfig` field, then `tsconfig.json`. A package `main` or directory `index.json` is no longer read as that config, and an extensionless `tsconfig` field still finds its `.json` file when a module of the same name sits beside it.
