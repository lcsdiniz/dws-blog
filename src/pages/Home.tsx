import { useState } from "react";
import SwapVert from "../components/ui/icons/SwapVert";
import Filters from "../components/layout/Filters";
import Posts from "../components/layout/Posts";

export default function Home() {
  const [sortOption, setSortOption] = useState("Newest");

  function handleSortChange() {
    setSortOption(sortOption === "Newest" ? "Oldest" : "Newest");
  }

  return (
    <div className="home">
      <div className="home__header">
        <h1 className="page-title">DWS blog</h1>

        <div className="sort">
          <h3 className="sort__label">Sort by:</h3>

          <button className="sort__button" onClick={handleSortChange}>
            <span>{sortOption} first</span>
            <SwapVert />
          </button>
        </div>
      </div>

      <div className="home__content">
        <Filters />
        <Posts />
      </div>
    </div>
  );
}
