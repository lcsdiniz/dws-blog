import { createContext, useContext, useState } from "react";

type FilterState = {
  categories: string[];
  authors: string[];
};

type FilterContextValue = {
  filters: FilterState;        
  pendingFilters: FilterState;
  togglePendingCategory: (id: string) => void;
  togglePendingAuthor: (id: string) => void;
  applyFilters: () => void;
  resetPending: () => void;
};

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    authors: [],
  });

  const [pendingFilters, setPendingFilters] = useState<FilterState>({
    categories: [],
    authors: [],
  });

  function togglePendingCategory(id: string) {
    setPendingFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter(c => c !== id)
        : [...prev.categories, id],
    }));
  }

  function togglePendingAuthor(id: string) {
    setPendingFilters(prev => ({
      ...prev,
      authors: prev.authors.includes(id)
        ? prev.authors.filter(a => a !== id)
        : [...prev.authors, id],
    }));
  }

  function applyFilters() {
    setFilters(pendingFilters);
  }

  function resetPending() {
    setPendingFilters({ categories: [], authors: [] });
  }

  return (
    <FilterContext.Provider
      value={{
        filters,
        pendingFilters,
        togglePendingCategory,
        togglePendingAuthor,
        applyFilters,
        resetPending
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be inside Provider");
  return ctx;
}
