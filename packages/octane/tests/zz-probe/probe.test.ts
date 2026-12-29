import { describe, it } from 'vitest';
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { act, createRoot, hydrateRoot } from '../../src/index.js';
import * as ServerRT from 'octane/server';
import { prerender } from 'octane/static';
import { loadServerFixture } from '../_server-fixture.js';

const prod = process.env.OCTANE_TEST_COMPILE_MODE === 'prod';
const out = (line: string) => appendFileSync(process.env.PROBE_OUT!, `${prod ? 'prod' : 'dev'} ${line}\n`);
const strip = (h: string) =>
	h.replace(/<!--[\s\S]*?-->/g, '').replace(/<title[\s\S]*?<\/title>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
		.replace(/<script[\s\S]*?<\/script>/g, '').replace(/ (id|for)="[^"]*"/g, ' $1="ID"');
const tick = async () => { for (let i = 0; i < 4; i++) await act(async () => { await new Promise((r) => setTimeout(r, 5)); }); };

async function serverHtml(entry: string, comp: any, props: any): Promise<string> {
	if (entry === 'string') return ServerRT.renderToString(comp, props).html;
	if (entry === 'prerender') return (await prerender(comp, props)).html;
	const stream: any = await (ServerRT as any).renderToReadableStream(comp, props);
	await stream.allReady;
	return await new Response(stream).text();
}

async function probe(name: string, serverComp: any, clientComp: any, entry: string) {
	const bad: string[] = [];
	const logs: string[] = [];
	const origE = console.error, origW = console.warn;
	const grab = (...a: any[]) => { logs.push(a.map(String).join(' ').slice(0, 160)); };
	console.error = grab; console.warn = grab;
	const c = document.createElement('div');
	const ref = document.createElement('div');
	document.body.append(c, ref);
	let html = '';
	try {
		html = await serverHtml(entry, serverComp, { k: 'a' });
		const template = document.createElement('div');
		template.innerHTML = html;
		if (entry === 'stream' && template.querySelector('script')) { out(`${name} ${entry} SKIP-segmented`); return; }
		c.innerHTML = html;
		const nodes = [...c.querySelectorAll('*')].filter((n) => !['TITLE', 'STYLE', 'SCRIPT'].includes(n.tagName));
		const serverVisible = strip(c.innerHTML);
		const rec: unknown[] = [];
		let root: any, refRoot: any;
		await act(async () => { refRoot = createRoot(ref); refRoot.render(clientComp, { k: 'a' }); });
		await tick();
		await act(async () => { root = hydrateRoot(c, clientComp, { k: 'a' }, { onRecoverableError: (e: unknown) => rec.push(e) }); });
		await tick();
		const same = (label: string) => { if (strip(c.innerHTML) !== strip(ref.innerHTML)) bad.push(`${label}:dom ${strip(c.innerHTML)} != ${strip(ref.innerHTML)}`); };
		if (rec.length) bad.push('recoverable:' + String((rec[0] as any)?.message ?? rec[0]).slice(0, 140));
		const lost = nodes.filter((n) => !c.contains(n)).length;
		if (lost) bad.push(`lost:${lost}/${nodes.length}`);
		same('hydrate');
		if (serverVisible !== strip(ref.innerHTML)) bad.push(`server:${serverVisible} != ${strip(ref.innerHTML)}`);
		const before = [...c.querySelectorAll('*')], refBefore = [...ref.querySelectorAll('*')];
		await act(async () => { root.render(clientComp, { k: 'a' }); refRoot.render(clientComp, { k: 'a' }); });
		await tick();
		same('rerender');
		const kept = (list: Element[], box: Element) => list.map((n) => (box.contains(n) ? 1 : 0)).join('');
		const a1 = kept(before, c), r1 = kept(refBefore, ref);
		if (a1 !== r1) bad.push(`rerender:identity ${a1} != ${r1}`);
		await act(async () => { root.render(clientComp, { k: 'b' }); refRoot.render(clientComp, { k: 'b' }); });
		await tick();
		same('rekey');
		const a2 = kept(before, c), r2 = kept(refBefore, ref);
		if (a2 !== r2) bad.push(`rekey:identity ${a2} != ${r2}`);
		root.unmount(); refRoot.unmount();
		if (strip(c.innerHTML) !== strip(ref.innerHTML)) bad.push(`unmount:left ${strip(c.innerHTML)}`);
	} catch (e: any) {
		bad.push('threw:' + String(e?.message ?? e).slice(0, 160));
	} finally {
		console.error = origE; console.warn = origW;
		c.remove(); ref.remove();
		if (logs.length) bad.push('log:' + logs[0].replace(/\n/g, ' '));
		out(`${name} ${entry} ${bad.length ? 'FAIL ' + bad.join(' | ').replace(/\n/g, ' ') : 'OK'} #${createHash('sha1').update(html.replace(/<script[\s\S]*?<\/script>/g, '')).digest('hex').slice(0, 8)}`);
	}
}

const files = ['probe-fixtures-s.tsrx', 'probe-fixtures-t.tsrx', 'probe-fixtures.tsx'];
const clients = import.meta.glob(['./probe-fixtures.tsx', './probe-fixtures-t.tsrx', './probe-fixtures-s.tsrx']);

describe('probe', () => {
	for (const file of files) {
		it(file, async () => {
			const client: any = await clients['./' + file]();
			let server: any;
			try {
				server = loadServerFixture(join(process.cwd(), 'packages/octane/tests/zz-probe', file), { compileOptions: { dev: !prod, hmr: false } });
			} catch (e: any) { out(`${file} LOAD-FAIL ${String(e.message).slice(0, 300)}`); return; }
			for (const name of Object.keys(server).filter((n) => /^[CT]\d/.test(n)).sort())
				for (const entry of ['string', 'prerender', 'stream'])
					await probe(`${file.includes('-s.') ? 'strong:' : ''}${name}`, server[name], client[name], entry);
		}, 600_000);
	}
	it('depth', () => {
		const server: any = loadServerFixture(join(process.cwd(), 'packages/octane/tests/zz-probe', 'probe-fixtures.tsx'), { compileOptions: { dev: !prod, hmr: false } });
		for (const name of ['Deep', 'DeepOnly']) {
			let lo = 0, hi = 60000, why = '';
			while (hi - lo > 25) {
				const mid = (lo + hi) >> 1;
				try { ServerRT.renderToString(server[name], { n: mid }); lo = mid; } catch (e: any) { why = String(e.message).slice(0, 60); hi = mid; }
			}
			out(`DEPTH ${name} max=${lo} ${why}`);
		}
	}, 120_000);
});
