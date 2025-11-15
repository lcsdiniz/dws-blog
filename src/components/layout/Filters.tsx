import MobileFilters from "./MobileFilters";
import DesktopFilters from "./DesktopFilters";
import { useFilters } from "../../hooks/useFilters";
import { useAuthors } from "../../hooks/useAuthors";
import { useCategories } from "../../hooks/useCategories";

interface FiltersProps {
  readonly type: "mobile" | "desktop";
}

export default function Filters({ type }: FiltersProps) {
  const { authors } = useAuthors();
  const { categories } = useCategories();
  const { pendingFilters, togglePendingCategory, togglePendingAuthor, applyFilters } = useFilters();

  if (type === "mobile") {
    return <MobileFilters categories={categories} authors={authors} />;
  }

  return (
    <DesktopFilters
      categories={categories}
      authors={authors}
      selected={pendingFilters}
      onToggleCategory={togglePendingCategory}
      onToggleAuthor={togglePendingAuthor}
      onApply={applyFilters}
    />
  );
}
