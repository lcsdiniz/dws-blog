import { useRef, useEffect, useState } from "react";
import ArrowLeft from "../ui/icons/ArrowLeft";
import Close from "../ui/icons/Close";
import type { Category } from "../../types/category";
import { CategoriesAPI } from "../../api/category";


interface SearchOverlayProps {
  readonly onClose: () => void;
}

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [value, setValue] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    CategoriesAPI.getAll().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="mobile-search-overlay">
      <button className="mobile-search-overlay__backdrop" onClick={onClose} />

      <div className="mobile-search-overlay__content" ref={overlayRef}>
        <div className="mobile-search-overlay__header">
          <div className="mobile-search-overlay__searchbar">
            <button onClick={onClose}>
              <ArrowLeft color="#202122" />
            </button>

            <input type="text" placeholder="Search" value={value} onChange={(e) => setValue(e.target.value)}/>
            
            <button onClick={() => setValue("")}>
              <Close color="#85868C" />
            </button>
          </div>
        </div>

        <ul className="mobile-search-overlay__categories">
          {categories.map((category) => (
            <li key={category.id}>{category.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
