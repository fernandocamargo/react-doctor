// verdict: pass
// rule: rerender-lazy-state-init
// weakness: library-idiom
// source: bound lazy state initializer regression
import { useState } from "react";

declare function createMachine(config: { name: string }): { id: string };

const buildMachine = (config: { name: string }) => createMachine(config);

export function Panel({ config }: { config: { name: string } }) {
  const [machine] = useState(buildMachine.bind(undefined, config));
  return <div>{machine.id}</div>;
}
