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
    <div className="bg-gray-100 p-[16px] gap-4 col-span-1 rounded-[16px] shadow-[0px_3px_18.1px_0px_#5B7BC14A]">
      <h2 className="flex items-center gap-[8px] font-semibold text-[24px]">
        <FilterIcon />
        Filters
      </h2>

      <div className="flex flex-col">
        <h3 className="font-semibold text-base">Category</h3>
        {categories.map(({ id, isSelected }: FilterItem) => (
          <button
            key={id}
            className={`
              w-full py-[12px] text-left text-[14px] transition-all mb-1.5
              ${
                isSelected
                  ? "rounded-md border border-teal-600 text-teal-600 font-semibold"
                  : "border-b border-gray-200 rounded-t-md hover:bg-teal-100 hover:border-b-teal-600"
              }
           `}
            onClick={() => handleSelectCategory(id)}
          >
            <span className="ml-2">Category {id + 1}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col">
        <h3 className="font-semibold text-base">Authors</h3>
        {authors.map(({ id, isSelected }: FilterItem) => (
          <button
            key={id}
            className={`
              w-full py-[12px] text-left text-[14px] transition-all mb-1.5
              ${
                isSelected
                  ? "rounded-md border border-teal-600 text-teal-600 font-semibold"
                  : "border-b border-gray-200 rounded-t-md hover:bg-teal-100 hover:border-b-teal-600"
              }
           `}
            onClick={() => handleSelectAuthor(id)}
          >
            <span className="ml-2">Author Lastname {id + 1}</span>
          </button>
        ))}
      </div>

      <button className="bg-pink-600 text-gray-100 p-[12px] rounded-[42px] w-full font-semibold text-base">
        Apply filters
      </button>
    </div>
  );
}
