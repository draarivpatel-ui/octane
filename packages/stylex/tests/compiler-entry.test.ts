import { describe, expect, it, vi } from 'vitest';

vi.mock('octane/compiler/volar', async () => {
	const actual =
		await vi.importActual<typeof import('octane/compiler/volar')>('octane/compiler/volar');
	return { ...actual, compile_to_volar_mappings: undefined };
});

import { compile_to_volar_mappings } from '../src/compiler.js';

describe('StyleX editor entry', () => {
	it('compiles through compileToVolarMappings when octane does not export the editor name', () => {
		expect(
			compile_to_volar_mappings('export function App() @{ <p /> }\n', '/tmp/src/App.tsrx', {
				loose: true,
			}).errors,
		).toEqual([]);
	});
});
