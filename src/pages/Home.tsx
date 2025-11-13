import { useState } from "react";
import SwapVert from "../components/ui/icons/SwapVert";
import Filters from "../components/layout/Filters";
import Posts from "../components/layout/Posts";

export default function Home() {
  const [sortOption, setSortOption] = useState("Newest");

  function handleSortChange() {
    if(sortOption === "Newest") {
      setSortOption("Oldest");
    } else {
      setSortOption("Newest");
    }
  }

  return (
    <div className="bg-gray-100 py-2 px-[56px]">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-bold text-[36px]">DWS blog</h1>
        </div>

        <div className="flex items-center">
          <h3 className="flex text-base font-bold text-gray-600">
            Sort by: 
          </h3>
          <button
            className="group rounded-full flex items-center p-2 text-gray-600 hover:bg-teal-600 hover:text-white transition duration-200 ease-in-out"
            onClick={handleSortChange}
          >
            <span className="px-2 group-hover:font-bold transition-all">{sortOption} first</span>
            <SwapVert className="text-teal-600 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-[24px]">
        <Filters />

        <Posts />
      </div>
    </div>
  );
}
