import { useState, useRef, useEffect } from "react";
import ArrowDown from "./icons/ArrowDown";
import Close from "./icons/Close";

interface DropdownButtonProps {
  readonly label: string;
  readonly items: string[];
}

export default function DropdownButton({ label, items }: DropdownButtonProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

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

  function toggleItem(item: string) {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]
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
        {selected.length > 0 ? selected.join(", ") : label}

        {selected.length > 0 ? (
          <span
            className="dropdown__clear"
            onClick={(e) => {
              e.stopPropagation();
              clearSelection();
            }}
          >
            <Close />
          </span>
        ) : (
          <ArrowDown />
        )}
      </button>

      {open && (
        <ul className="dropdown__list">
          {items.map((item) => (
            <li
              key={item}
              className={`dropdown__item ${
                selected.includes(item) ? "is-selected" : ""
              }`}
              onClick={() => toggleItem(item)}
            >
              {item}
              {selected.includes(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
