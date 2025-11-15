import FilterIcon from "../ui/icons/FilterIcon";
import type { Category } from "../../types/category";
import type { Author } from "../../types/author";

interface DesktopFiltersProps {
  readonly categories: Category[];
  readonly authors: Author[];
  readonly selected: { authors: string[]; categories: string[] };
  readonly onToggleCategory: (id: string) => void;
  readonly onToggleAuthor: (id: string) => void;
  readonly onApply: () => void;
}

export default function DesktopFilters({ categories, authors, selected, onToggleCategory, onToggleAuthor, onApply }: DesktopFiltersProps) {

  return (
    <div className="filters">
      <h2 className="filters__title">
        <FilterIcon />
        Filters
      </h2>

      <div className="filters__group">
        <h3>Category</h3>

        {categories.map(({ id, name }: Category) => (
          <button
            key={id}
            className={`filters__item ${selected.categories.includes(id) ? "is-selected" : ""}`}
            onClick={() => onToggleCategory(id)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="filters__group">
        <h3>Authors</h3>

        {authors.map(({ id, name }) => (
          <button
            key={id}
            className={`filters__item ${selected.authors.includes(id) ? "is-selected" : ""}`}
            onClick={() => onToggleAuthor(id)}
          >
            {name}
          </button>
        ))}
      </div>

      <button className="filters__btn w-full" onClick={onApply}>
        Apply filters
      </button>
    </div>
  );
}
