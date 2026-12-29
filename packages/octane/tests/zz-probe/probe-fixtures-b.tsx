/** @jsxImportSource octane */
import { ErrorBoundary, Suspense, createContext, use, useContext, useState } from 'octane';
const Theme = createContext('none');
function Read(_: any) { return <q>{useContext(Theme)}</q>; }
function Profile({ k }: any) { const [n] = useState(k); return <label>{n}<input /></label>; }
function Boom(_: any): any { throw new Error('boom'); }
const cache = new Map<string, Promise<string>>();
function load(v: string) { let p = cache.get(v); if (!p) cache.set(v, (p = Promise.resolve(v))); return p; }
function Data({ v }: any) { return <output>{use(load(v))}</output>; }

export function C01_susp({ k }: any) { return <main><Suspense key={k} fallback={<i>w</i>}><Profile k={k} /></Suspense><u>z</u></main>; }
export function C02_ctx({ k }: any) { return <main><Theme key={k} value={k}><Read /></Theme><u>z</u></main>; }
export function C03_suspData({ k }: any) { return <main><Suspense key={k} fallback={<i>w</i>}><Data v={'d' + k} /></Suspense><u>z</u></main>; }
export function C04_suspDataRoot({ k }: any) { return <Suspense key={k} fallback={<i>w</i>}><Data v={'r' + k} /></Suspense>; }
export function C05_ebThrow({ k }: any) { return <main><ErrorBoundary key={k} fallback={<i>err</i>}><Boom /></ErrorBoundary><u>z</u></main>; }
export function C06_ebThrowRoot({ k }: any) { return <ErrorBoundary key={k} fallback={<i>err</i>}><Boom /></ErrorBoundary>; }
export function C07_ebInSusp({ k }: any) { return <main><Suspense key={k} fallback={<i>w</i>}><ErrorBoundary fallback={<i>err</i>}><Boom /></ErrorBoundary></Suspense><u>z</u></main>; }
export function C08_ctxData({ k }: any) { return <main><Suspense fallback={<i>w</i>}><Theme key={k} value={k}><Data v={'c' + k} /><Read /></Theme></Suspense></main>; }
export function C09_suspSiblings({ k }: any) { return <main><Suspense key={k} fallback={<i>w</i>}><Data v={'s' + k} /></Suspense><Suspense key={k + 'q'} fallback={<i>w</i>}><Data v={'t' + k} /></Suspense></main>; }
