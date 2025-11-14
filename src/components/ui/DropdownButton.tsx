import { useState, useRef, useEffect } from "react";
import ArrowDown from "./icons/ArrowDown";
import Close from "./icons/Close";
import type { Category } from "../../types/category";
import type { Author } from "../../types/author";


interface DropdownButtonProps {
  readonly label: string;
  readonly items: Category[] | Author[];
}

interface DropdownItem {
  id: string;
  name: string;
}

export default function DropdownButton({ label, items }: DropdownButtonProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<DropdownItem[]>([]);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleItem(item: DropdownItem) {
    setSelected((prev) =>
      prev.some((v) => v.id === item.id)
        ? prev.filter((v) => v.id !== item.id)
        : [...prev, item]
    );
  }


  function clearSelection() {
    setSelected([]);
  }

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button
        className="dropdown__btn"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {selected.length > 0 ? selected.map(item => item.name).join(", ") : label}

        {selected.length > 0 ? (
          <button
            className="dropdown__clear"
            onClick={(e) => {
              e.stopPropagation();
              clearSelection();
            }}
            type="button"
            aria-label="Clear selection"
          >
            <Close />
          </button>
        ) : (
          <ArrowDown />
        )}
      </button>

      {open && (
        <ul className="dropdown__list">
          {items.map((item) => (
            <button
              key={item.id}
              className={`dropdown__item ${
                selected.some((v) => v.id === item.id) ? "is-selected" : ""
              }`}
              onClick={() => toggleItem(item)}
            >
              {item.name}
            </button>
          ))}
        </ul>
      )}
    </div>
  );
}
