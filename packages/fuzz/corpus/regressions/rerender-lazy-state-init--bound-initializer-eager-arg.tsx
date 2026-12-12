// verdict: fail
// rule: rerender-lazy-state-init
// weakness: library-idiom
// source: bound lazy state initializer with eager argument regression
import { useState } from "react";

declare function createMachine(rows: string[]): { id: string };
declare function makeRows(raw: string): string[];

const buildMachine = (rows: string[]) => createMachine(rows);

export function Panel({ raw }: { raw: string }) {
  const [machine] = useState(buildMachine.bind(undefined, makeRows(raw)));
  return <div>{machine.id}</div>;
}
