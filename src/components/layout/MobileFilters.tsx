import type { Author } from "../../types/author";
import type { Category } from "../../types/category";
import DropdownButton from "../ui/DropdownButton";

interface MobileFiltersProps {
  readonly categories: Category[];
  readonly authors: Author[];
}

export default function MobileFilters({ categories, authors }: MobileFiltersProps) {
  return (
    <>
      <DropdownButton label="Category" items={categories} />
      <DropdownButton label="Author" items={authors} />
    </>
  );
}