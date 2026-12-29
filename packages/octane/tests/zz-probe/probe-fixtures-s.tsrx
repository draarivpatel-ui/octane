'use strong';
import { useState, Suspense } from 'octane';

function Profile({ k }: any) @{
	const [n, setN] = useState(() => k);
	<label>
		{n}
		<input onInput={() => setN(n)} />
	</label>
}
function Box({ children }: any) @{
	<section>{children}</section>
}
export function T01_ret({ k }: any) {
	return <main><Profile key={k} k={k} /></main>;
}
export function T02_retRoot({ k }: any) {
	return <Profile key={k} k={k} />;
}
export function T03_tpl({ k }: any) @{
	<main><Profile key={k} k={k} /></main>
}
export function T04_tplRoot({ k }: any) @{
	<Profile key={k} k={k} />
}
export function T05_retIf({ k }: any) {
	return <main>
		@if (k) {
			<Profile key={k} k={k} />
		}
		<Profile key={k} k={k} />
	</main>;
}
export function T06_retBoxIf({ k }: any) {
	return <main><Box>
		@if (k) {
			<p>p</p>
		}
		<Profile key={k} k={k} />
	</Box></main>;
}
export function T07_retKeyedBoxIf({ k }: any) {
	return <main><Box key={k}>
		@if (k) {
			<p>p</p>
		}
		<Profile key={k} k={k} />
	</Box></main>;
}
export function T08_retBoxFor({ k }: any) {
	return <main><Box>
		@for (const v of [k, 'm']; key v) {
			<Profile key={v} k={v} />
		}
	</Box></main>;
}
export function T09_codeEarly({ k }: any) @{
	if (k === 'zz') return <p>no</p>;
	<main><Profile key={k} k={k} /></main>
}
export function T10_codeEarlyBox({ k }: any) @{
	if (k === 'zz') return <p>no</p>;
	<Box><Profile key={k} k={k} /></Box>
}
export function T11_codeEarlyRoot({ k }: any) @{
	if (k === 'zz') return <p>no</p>;
	<Profile key={k} k={k} />
}
export function T12_tplBox({ k }: any) @{
	<main><Box key={k}><Profile key={k} k={k} /></Box></main>
}
export function T13_retSusp({ k }: any) {
	return <main><Suspense fallback={<i>w</i>}><Profile key={k} k={k} /></Suspense></main>;
}
export function T14_retTernary({ k }: any) {
	return <main>{k ? <div><Profile key={k} k={k} /></div> : null}</main>;
}
export function T15_tplTernary({ k }: any) @{
	<main>{k ? <div><Profile key={k} k={k} /></div> : null}</main>
}
export function T16_tplValue({ k }: any) @{
	const el = <main><Profile key={k} k={k} /></main>;
	<>{el}</>
}
export function T17_retTry({ k }: any) {
	return <main><Box>
		@try {
			<Profile key={k} k={k} />
		} @catch (e) {
			<i>e</i>
		}
		<Profile key={k} k={k} />
	</Box></main>;
}
export function T18_retKeyedHostBoxIf({ k }: any) {
	return <div key={k}><Box>
		@if (k) {
			<p>p</p>
		}
		<Profile key={k} k={k} />
	</Box></div>;
}
export function T21_strongSpreadAfter({ k }: any) {
	const rest = { k };
	return <main><Profile key={k} {...rest} /><p>z</p></main>;
}
export function T22_strongSpreadBefore({ k }: any) {
	const rest = { k };
	return <main><Profile {...rest} key={k} /><p>z</p></main>;
}
export function T23_strongSpreadRoot({ k }: any) {
	const rest = { k };
	return <Profile key={k} {...rest} />;
}
export function T24_strongSpreadTpl({ k }: any) @{
	const rest = { k };
	<main><Profile key={k} {...rest} /></main>
}
