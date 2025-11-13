import { useState } from "react";
import FilterIcon from "../ui/icons/FilterIcon";

type FilterItem = {
  id: number;
  isSelected: boolean;
};

export default function Filters() {
  function startArray() {
    return [...new Array(5).keys()].map((value: number) => ({
      id: value,
      isSelected: false,
    }))
  }

  const [categories, setCategories] = useState<FilterItem[]>(() => startArray());

  const [authors, setAuthors] = useState<FilterItem[]>(() => startArray());

  function handleSelectCategory(id: number) {
    const updatedCategories = categories.map((category) =>
      category.id === id
        ? { ...category, isSelected: !category.isSelected }
        : category
    );

    setCategories(updatedCategories);
  }

  function handleSelectAuthor(id: number) {
    const updatedAuthors = authors.map((author) =>
      author.id === id
        ? { ...author, isSelected: !author.isSelected }
        : author
    );

    setAuthors(updatedAuthors);
  }

  return (
    <div className="filters">
      <h2 className="filters__title">
        <FilterIcon />
        Filters
      </h2>

      <div className="filters__group">
        <h3>Category</h3>

        {categories.map(({ id, isSelected }) => (
          <button
            key={id}
            className={`filters__item ${isSelected ? "is-selected" : ""}`}
            onClick={() => handleSelectCategory(id)}
          >
            Category {id + 1}
          </button>
        ))}
      </div>

      <div className="filters__group">
        <h3>Authors</h3>

        {authors.map(({ id, isSelected }) => (
          <button
            key={id}
            className={`filters__item ${isSelected ? "is-selected" : ""}`}
            onClick={() => handleSelectAuthor(id)}
          >
            Author Lastname {id + 1}
          </button>
        ))}
      </div>

      <button className="filters__btn w-full">Apply filters</button>
    </div>
  );
}
