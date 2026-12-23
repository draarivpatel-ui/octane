---
'octane': patch
'@octanejs/cli': patch
'@octanejs/stylex': patch
---

Editor and `octane analyze` alias lookup follows a directory or package `extends` to its `tsconfig.json`, and a later `extends` entry still inherits paths from a base an earlier entry already used. `compile_to_volar_mappings` no longer throws in a host without Node, or in StyleX paired with an older `octane`. An imported hook that returns a state tuple it was given keeps that state as the caller's.
