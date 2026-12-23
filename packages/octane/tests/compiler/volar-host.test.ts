// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest';

const SOURCE = 'export function App() @{ <p /> }\n';

describe('compile_to_volar_mappings outside Node', () => {
	const builtin = process.getBuiltinModule;
	afterEach(() => {
		process.getBuiltinModule = builtin;
	});

	it('still maps a file when process.getBuiltinModule is missing', async () => {
		const volar = await import('octane/compiler/volar');
		process.getBuiltinModule = undefined as unknown as typeof process.getBuiltinModule;
		expect(
			volar.compile_to_volar_mappings(SOURCE, '/tmp/src/App.tsrx', { loose: true }).errors,
		).toEqual([]);
	}, 20_000);
});
