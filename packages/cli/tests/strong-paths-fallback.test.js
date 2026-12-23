import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

/** @type {(((request: string) => string | null) | undefined)[]} */
const resolvers = [];

vi.mock('../src/kernel/project.js', async () => {
	const actual = await vi.importActual('../src/kernel/project.js');
	return {
		...actual,
		importFromProject: async (root, specifier) => {
			if (specifier === 'octane/compiler/bundler') {
				return {
					createOctaneCompiler() {
						return {
							strongModuleStatus: () => ({ strong: true }),
							importedCallCheck(_file, _source, resolveImport) {
								resolvers.push(resolveImport);
								return null;
							},
							builtinHookImports: () => [],
						};
					},
					findLeadingJsxImportSourcePragma: () => null,
				};
			}
			return actual.importFromProject(root, specifier);
		},
	};
});

const { loadStrongPolicy } = await import('../src/analysis/strong-coverage.js');
const { loadTsconfig } = await import('../src/kernel/project.js');

describe('analyze aliases without bundler.tsconfigPaths', () => {
	/** @type {string | undefined} */
	let root;
	afterEach(() => {
		resolvers.length = 0;
		if (root) rmSync(root, { recursive: true, force: true });
	});

	it('follows tsconfig paths when the installed octane does not export them', async () => {
		root = mkdtempSync(path.join(tmpdir(), 'octane-paths-fallback-'));
		writeFileSync(
			path.join(root, 'tsconfig.json'),
			JSON.stringify({ compilerOptions: { paths: { '@/*': ['src/*'] } } }),
		);
		const { policy } = await loadStrongPolicy(
			{ root, octaneConfigPath: null, tsconfig: loadTsconfig(root) },
			{ required: true },
		);
		policy?.importedCallCheck(path.join(root, 'src/App.tsrx'));
		expect(resolvers[0]?.('@/clock')).toBe(path.join(root, 'src/clock'));
	});
});
