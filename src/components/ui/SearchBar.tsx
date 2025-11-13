import { SearchIcon } from "./icons/SearchIcon";
import "../../styles/ui/_searchbar.scss";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Search" />
      
      <div className="search-button">
        <SearchIcon />
      </div>
    </div>
  );
}
