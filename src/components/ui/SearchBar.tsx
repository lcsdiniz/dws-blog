import { useState } from "react";
import { SearchIcon } from "./icons/SearchIcon";
import SearchOverlay from "../layout/SearchOverlay";

export default function SearchBar() {
  const [overlayOpen, setOverlayOpen] = useState(false);
  
  return (
    <>
      <div className="search-bar">
        <div className="search-input-container">
          <input name="search" type="text" placeholder="Search" />
        </div>

        <button className="search-button" onClick={() => setOverlayOpen(true)}>
          <SearchIcon />
        </button>
      </div>

      {overlayOpen && (
        <SearchOverlay
          onClose={() => setOverlayOpen(false)}
        />
      )}
    </>
  );
}