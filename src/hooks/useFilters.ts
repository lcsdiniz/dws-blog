import { useFilterContext } from "../context/FilterContext";

export function useFilters() {
  return useFilterContext();
}
