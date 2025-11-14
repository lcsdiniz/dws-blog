import { useEffect, useState } from "react";
import { CategoriesAPI } from "../../api/category";
import type { Category } from "../../types/category";
import type { Author } from "../../types/author";
import { AuthorsAPI } from "../../api/author";
import MobileFilters from "./MobileFilters";
import DesktopFilters from "./DesktopFilters";

interface FiltersProps {
  readonly type: "mobile" | "desktop";
}

export default function Filters({ type }: FiltersProps) {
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

  function handleDeviceType() {
    if(type === "mobile") {
      return <MobileFilters categories={categories} authors={authors} />;
    } else {
      return <DesktopFilters categories={categories} authors={authors} selected={selectedFilters} onToggle={handleToggle} />;
    }
  }

  return (
    <>{handleDeviceType()}</>
  );
}
