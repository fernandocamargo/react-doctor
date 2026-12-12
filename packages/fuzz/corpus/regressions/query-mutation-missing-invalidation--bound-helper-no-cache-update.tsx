// verdict: fail
// rule: query-mutation-missing-invalidation
// weakness: library-idiom
// source: bound mutation lifecycle callback without cache update regression
import { useMutation } from "@tanstack/react-query";

const logSettled = (id: string) => console.log(id);

export function useDeleteItem(id: string) {
  return useMutation({
    mutationFn: () => fetch(`/api/items/${id}`, { method: "DELETE" }),
    onSettled: logSettled.bind(undefined, id),
  });
}
