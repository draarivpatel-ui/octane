/** @jsxImportSource octane */
function Cell({ v }: any) { return <td>{v}</td>; }
function KRow({ i }: any) { return <tr><Cell key="a" v={i} /><Cell key="b" v="name" /><Cell key="c" v="x" /><Cell key="d" v="y" /></tr>; }
function URow({ i }: any) { return <tr><Cell v={i} /><Cell v="name" /><Cell v="x" /><Cell v="y" /></tr>; }
const rows = Array.from({ length: 250 }, (_, i) => i);
export function Keyed() { return <table><tbody>{rows.map((i) => <KRow key={i} i={i} />)}</tbody></table>; }
export function Unkeyed() { return <table><tbody>{rows.map((i) => <URow key={i} i={i} />)}</tbody></table>; }
