// verdict: pass
// rule: query-mutation-missing-invalidation
// weakness: library-idiom
// source: bound mutation lifecycle callback and array helper regression
import { useMutation } from "@tanstack/react-query";
import { queries } from "./queries";

const invalidate = (filters: { queryKey: string[] }) => queries.invalidateQueries(filters);
const reset = (filters: { queryKey: string[] }) => queries.resetQueries(filters);
const refresh = (locations: { queryKey: string[] }[], reader: { reset?: boolean }) =>
  locations.map(reader.reset ? reset : invalidate);
const settle = (reads: { reset?: boolean }[], locations: { queryKey: string[] }[]) =>
  Promise.all(reads.flatMap(refresh.bind(undefined, locations)));

export function useWrite(
  operation: () => Promise<void>,
  reads: { reset?: boolean }[],
  locations: { queryKey: string[] }[],
) {
  return useMutation(
    {
      mutationFn: operation,
      onSettled: settle.bind(undefined, reads, locations),
    },
    queries,
  );
}
