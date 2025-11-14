import { useEffect, useState } from "react";
import FilterIcon from "../ui/icons/FilterIcon";
import { CategoriesAPI } from "../../api/category";
import type { Category } from "../../types/category";
import type { Author } from "../../types/author";
import { AuthorsAPI } from "../../api/author";

export default function Filters() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<{ authors: string[]; categories: string[] }>({ authors: [], categories: [] });

  useEffect(() => {
    CategoriesAPI.getAll().then(setCategories).catch(console.error);
    AuthorsAPI.getAll().then(setAuthors).catch(console.error);
  }, []);


  function handleToggle(id: string, type: "category" | "author") {
    if(type === "category") {
      if (selectedFilters.categories.includes(id)) {
        setSelectedFilters(prev => ({ ...prev, categories: prev.categories.filter((catId) => catId !== id) }));
      } else {
        setSelectedFilters(prev => ({ ...prev, categories: [...prev.categories, id] }));
      }
    } else if(type === "author") {
      if (selectedFilters.authors.includes(id)) {
        setSelectedFilters(prev => ({ ...prev, authors: prev.authors.filter((authorId) => authorId !== id) }));
      } else {
        setSelectedFilters(prev => ({ ...prev, authors: [...prev.authors, id] }));
      }
    }
  }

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
            className={`filters__item ${selectedFilters.categories.includes(id) ? "is-selected" : ""}`}
            onClick={() => handleToggle(id, "category")}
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
            className={`filters__item ${selectedFilters.authors.includes(id) ? "is-selected" : ""}`}
            onClick={() => handleToggle(id, "author")}
          >
            {name}
          </button>
        ))}
      </div>

      <button className="filters__btn w-full">Apply filters</button>
    </div>
  );
}
