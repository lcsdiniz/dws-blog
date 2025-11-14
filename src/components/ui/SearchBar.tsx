import { SearchIcon } from "./icons/SearchIcon";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <div className="search-input-container">
        <input type="text" placeholder="Search" />
      </div>
      <button className="search-button">
        <SearchIcon />
      </button>
    </div>
  );
}