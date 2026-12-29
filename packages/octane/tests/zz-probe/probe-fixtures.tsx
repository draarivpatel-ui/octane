/** @jsxImportSource octane */
import { Activity, ErrorBoundary, Fragment, Suspense, ViewTransition, createContext, lazy, memo, use, useContext, useId, useState } from 'octane';

function Profile({ k = 'x', tag = 'p' }: any) {
	const [n] = useState(k);
	return <label data-t={tag}>{n}<input /></label>;
}
function Nul(_: any) { return null; }
function Str({ k }: any) { return 'str-' + k; }
function Num(_: any) { return 7; }
function Frag({ k }: any) { return <><i>{k}</i><b>two</b></>; }
function Arr({ k }: any) { return [<i key="1">{k}</i>, <b key="2">two</b>]; }
function Box({ children }: any) { return <section>{children}</section>; }
function Pass({ children }: any) { return children; }
function Outer({ k }: any) { return <Profile key={k} k={k} />; }
function Outer3({ k }: any) { return <Outer key={k} k={k} />; }
function Ids({ tag }: any) { const id = useId(); return <span><label for={id}>{tag}</label><input id={id} /></span>; }
function Boom(_: any): any { throw new Error('boom'); }
function Fixed() { return <em>fixed</em>; }
const Theme = createContext('none');
function Read(_: any) { return <q>{useContext(Theme)}</q>; }
const Memo = memo(Profile);
const Later = lazy(() => Promise.resolve({ default: Profile }));
const ui = { Profile };
function Dot({ k }: any) { return <circle r="2" data-k={k} />; }
function Shape({ k }: any) { return <svg><rect data-k={k} /></svg>; }
function Row({ k }: any) { return <tr><td>{k}</td></tr>; }
function Opt({ k }: any) { return <option value={k}>{k}</option>; }
function Li({ k }: any) { return <li>{k}</li>; }
const cache = new Map<string, Promise<string>>();
function load(v: string) { let p = cache.get(v); if (!p) cache.set(v, (p = Promise.resolve(v))); return p; }
function Data({ v }: any) { return <output>{use(load(v))}</output>; }
function Fresh({ v }: any) { return <output>{use(new Promise<string>((r) => setTimeout(() => r(v), 1)))}</output>; }

export function C01_only({ k }: any) { return <main><Profile key={k} k={k} /></main>; }
export function C02_between({ k }: any) { return <main><h1>h</h1><Profile key={k} k={k} /><p>f</p></main>; }
export function C03_root({ k }: any) { return <Profile key={k} k={k} />; }
export function C04_undef({ k }: any) { return <main><Profile key={undefined} k={k} /></main>; }
export function C05_null({ k }: any) { return <main><Profile key={null} k={k} /></main>; }
export function C06_undefRoot({ k }: any) { return <Profile key={undefined} k={k} />; }
export function C07_nullRoot({ k }: any) { return <Profile key={null} k={k} />; }
export function C08_maybe({ k }: any) { return <main><Profile key={k === 'a' ? undefined : k} k={k} /><p>z</p></main>; }
export function C09_spreadAfter({ k }: any) { const rest = { k }; return <main><Profile key={k} {...rest} /></main>; }
export function C10_spreadBefore({ k }: any) { const rest = { k }; return <main><Profile {...rest} key={k} /></main>; }
export function C11_children({ k }: any) { return <main><Box key={k}><p>{k}</p>text {k}</Box></main>; }
export function C12_oneText({ k }: any) { return <main><Box key={k}>{k}</Box></main>; }
export function C13_renderProp({ k }: any) { return <main><Render key={k}>{(v: string) => <b>{v}{k}</b>}</Render></main>; }
function Render({ children }: any) { return <div>{children('r-')}</div>; }
export function C14_null({ k }: any) { return <main><i>1</i><Nul key={k} /><i>2</i></main>; }
export function C15_str({ k }: any) { return <main>a<Str key={k} k={k} />b</main>; }
export function C16_num({ k }: any) { return <main><Num key={k} /></main>; }
export function C17_frag({ k }: any) { return <main><Frag key={k} k={k} /><u>z</u></main>; }
export function C18_arr({ k }: any) { return <main><Arr key={k} k={k} /><u>z</u></main>; }
export function C19_nulRoot({ k }: any) { return <Nul key={k} />; }
export function C20_strRoot({ k }: any) { return <Str key={k} k={k} />; }
export function C21_fragRoot({ k }: any) { return <Frag key={k} k={k} />; }
export function C22_arrRoot({ k }: any) { return <Arr key={k} k={k} />; }
export function C23_nested({ k }: any) { return <main><Box key={k}><Profile key={k} k={k} /></Box></main>; }
export function C24_chain({ k }: any) { return <main><Outer3 key={k} k={k} /><u>z</u></main>; }
export function C25_chainRoot({ k }: any) { return <Outer3 key={k} k={k} />; }
export function C26_suspInside({ k }: any) { return <main><Suspense fallback={<i>w</i>}><Profile key={k} k={k} /></Suspense></main>; }
export function C27_suspKeyed({ k }: any) { return <main><Suspense key={k} fallback={<i>w</i>}><Profile k={k} /></Suspense><u>z</u></main>; }
export function C28_suspRoot({ k }: any) { return <Suspense key={k} fallback={<i>w</i>}><Profile k={k} /></Suspense>; }
export function C29_ebKeyed({ k }: any) { return <main><ErrorBoundary key={k} fallback={<i>err</i>}><Profile k={k} /></ErrorBoundary></main>; }
export function C30_ebThrow({ k }: any) { return <main><Suspense fallback={<i>w</i>}><ErrorBoundary fallback={<i>err</i>}><Boom key={k} /></ErrorBoundary></Suspense><u>z</u></main>; }
export function C31_ctxProvider({ k }: any) { return <main><Theme key={k} value={k}><Read /></Theme></main>; }
export function C32_ctxBare({ k }: any) { return <Theme key={k} value={k}><Read /></Theme>; }
export function C33_fragmentKey({ k }: any) { return <main><Fragment key={k}><p>{k}</p><p>2</p></Fragment><u>z</u></main>; }
export function C34_fragmentKeyRoot({ k }: any) { return <Fragment key={k}><p>{k}</p><p>2</p></Fragment>; }
export function C35_fragmentKeyOne({ k }: any) { return <main><Fragment key={k}><Profile k={k} /></Fragment></main>; }
export function C36_memo({ k }: any) { return <main><Memo key={k} k={k} /></main>; }
export function C37_lazy({ k }: any) { return <main><Suspense fallback={<i>w</i>}><Later key={k} k={k} /></Suspense></main>; }
export function C38_member({ k }: any) { return <main><ui.Profile key={k} k={k} /></main>; }
export function C39_stringTag({ k }: any) { const Tag: any = 'section'; return <main><Tag key={k} class="c">t{k}</Tag><u>z</u></main>; }
export function C40_stringTagRoot({ k }: any) { const Tag: any = 'section'; return <Tag key={k}><p>{k}</p></Tag>; }
export function C41_dynamic({ k }: any) { const C = k === 'a' ? Profile : Str; return <main><C key={k} k={k} /></main>; }
export function C42_svg({ k }: any) { return <svg><Dot key={k} k={k} /></svg>; }
export function C43_svgRootComp({ k }: any) { return <main><Shape key={k} k={k} /></main>; }
export function C44_table({ k }: any) { return <table><tbody><Row key={k} k={k} /></tbody></table>; }
export function C45_select({ k }: any) { return <select><Opt key={k} k={k} /></select>; }
export function C46_list({ k }: any) { return <ul><Li key={k} k={k} /><Li key="s" k="s" /></ul>; }
export function C47_texts({ k }: any) { return <p>pre {k}<Str key={k} k={k} />{k} post</p>; }
export function C48_early({ k }: any) { if (k === 'a') return <Profile key="1" k={k} />; return <main><Profile key="2" k={k} /></main>; }
export function C49_ternary({ k }: any) { return <main>{k === 'a' ? <Profile key="p" k={k} /> : <Str key="s" k={k} />}</main>; }
export function C50_and({ k }: any) { return <main>{k && <Profile key={k} k={k} />}<u>z</u></main>; }
export function C51_array({ k }: any) { return <main>{[<Profile key="1" k={k} />, <Profile key="2" k={k} />]}</main>; }
export function C52_retFragment({ k }: any) { return <><Profile key={k} k={k} /><p>z</p></>; }
export function C53_retFragmentOne({ k }: any) { return <><Profile key={k} k={k} /></>; }
export function C54_map({ k }: any) { return <ul>{[k, 'm'].map((v) => <li key={v}><Profile key={v} k={v} /></li>)}</ul>; }
export function C55_mapDirect({ k }: any) { return <main>{[k, 'm'].map((v) => <Profile key={v} k={v} />)}</main>; }
export function C56_titleFrag({ k }: any) { return <><title>t</title><Profile key={k} k={k} /></>; }
export function C57_titleHost({ k }: any) { return <main><title>t</title><Profile key={k} k={k} /><u>z</u></main>; }
export function C58_titleRoot({ k }: any) { return <Box key={k}><title>t</title><p>{k}</p></Box>; }
export function C59_titleLayout({ k }: any) { return <main><Box><title>t</title><Profile key={k} k={k} /></Box></main>; }
export function C60_titleKeyedChild({ k }: any) { return <main><Box key={k}><title>t</title><Profile key={k} k={k} /></Box></main>; }
export function C61_titleDeep({ k }: any) { return <main><title>t</title><Box><div><Box><Profile key={k} k={k} /></Box></div></Box></main>; }
export function C62_activity({ k }: any) { return <main><Activity mode="visible"><Profile key={k} k={k} /></Activity></main>; }
export function C63_keyedHost({ k }: any) { return <main><div key={k}><Profile key={k} k={k} /></div></main>; }
export function C64_keyedHostRoot({ k }: any) { return <div key={k}><Profile key={k} k={k} /><Box><Profile key={k} k={k} /></Box></div>; }
export function C65_keyedHostTitle({ k }: any) { return <div key={k}><Box><title>t</title><Profile key={k} k={k} /></Box></div>; }
export function C66_noscript({ k }: any) { return <main><noscript><Profile key={k} k={k} /></noscript><u>z</u></main>; }
export function C67_ids({ k }: any) { return <main><Ids key={k} tag="1" /><Ids tag="2" /><Ids key={k + '3'} tag="3" /></main>; }
export function C68_idsRoot({ k }: any) { return <Ids key={k} tag={k} />; }
export function C69_static({ k }: any) { return <main><Fixed key="f" /><Fixed />{k}</main>; }
export function C70_staticRoot({ k }: any) { return <Fixed key="f" />; }
export function C71_data({ k }: any) { return <main><Suspense fallback={<i>w</i>}><aside><Data key={k} v={'one' + k} /></aside><div><Data key={k} v={'two' + k} /></div></Suspense></main>; }
export function C72_fresh({ k }: any) { return <main><Suspense fallback={<i>w</i>}><aside><Fresh key={k} v={'one' + k} /></aside><div><Fresh key={k} v={'two' + k} /></div></Suspense></main>; }
export function C73_freshSame({ k }: any) { return <main><Suspense fallback={<i>w</i>}><Fresh key={k} v={'one' + k} /><Fresh key={k + 'q'} v={'two' + k} /></Suspense></main>; }
export function C74_vt({ k }: any) { return <main><ViewTransition key={k}><Profile k={k} /></ViewTransition></main>; }
export function C75_siblingSameKey({ k }: any) { return <main><aside><Profile key={k} k={k} tag="1" /></aside><Profile key={k} k={k} tag="2" /></main>; }
export function C76_passKeyed({ k }: any) { return <main><Pass><Profile key={k} k={k} /></Pass></main>; }
export function C77_keyedPass({ k }: any) { return <main><Pass key={k}><Profile k={k} /></Pass></main>; }
export function C78_keyedPassRoot({ k }: any) { return <Pass key={k}>{k}</Pass>; }
export function C79_attrKeyed({ k }: any) { return <main><Slot head={<Profile key={k} k={k} />} /></main>; }
function Slot({ head }: any) { return <header>{head}</header>; }
export function C80_setup({ k }: any) { const el = <Profile key={k} k={k} />; return <main>{el}</main>; }
export const C81_arrow = ({ k }: any) => <main><Profile key={k} k={k} /></main>;
export const C82_arrowRoot = ({ k }: any) => <Profile key={k} k={k} />;
function row(k: string) { return <div><Profile key={k} k={k} /></div>; }
function RowC({ k }: any) { return <div><Profile key={k} k={k} /></div>; }
export function C83_directHelper({ k }: any) { return <main>{row(k)}</main>; }
export function C84_directComponent({ k }: any) { return <main>{RowC({ k })}<RowC k={k} /></main>; }
export function C85_keyedDirectRoot({ k }: any) { return <KeyedRoot key={k} k={k} />; }
function KeyedRoot({ k }: any) { return <Profile key={k} k={k} />; }
export function C86_twoRoots({ k }: any) { return <main><KeyedRoot k={k} /><i>z</i><KeyedRoot key={k} k={k} /></main>; }
export function Deep({ n }: any) { if (n <= 0) return <i>e</i>; return <div><Deep key="k" n={n - 1} /></div>; }
export function DeepOnly({ n }: any) { if (n <= 0) return <i>e</i>; return <Deep0 key="k" n={n} />; }
function Deep0({ n }: any) { return <DeepOnly n={n - 1} />; }
