import { useState } from "react";
import Card from "../components/ui/Card";
import SwapVert from "../components/ui/icons/SwapVert";
import FilterIcon from "../components/ui/icons/FilterIcon";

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
        <div className="bg-gray-100 p-[16px] col-span-1 rounded-[16px] shadow-[0px_3px_18.1px_0px_#5B7BC14A]">
          <h2 className="flex items-center gap-[8px] font-semibold text-[24px]">
            <FilterIcon />
            Filters
          </h2>

          <div className="flex flex-col">
            <h3>Category</h3>
            <button className="py-[12px] text-[14px] text-left border-b-[1px] border-b-gray-200">
              Category 1
            </button>
            <button className="py-[12px] text-[14px] text-left border-b-[1px] border-b-gray-200">
              Category 2
            </button>
          </div>

          <div className="flex flex-col">
            <h3>Authors</h3>
            <button className="py-[12px] text-[14px] text-left border-b-[1px] border-b-gray-200">
              Category 1
            </button>
            <button className="py-[12px] text-[14px] text-left border-b-[1px] border-b-gray-200">
              Category 2
            </button>
          </div>
        
          <button className="bg-pink-600 text-gray-100 p-[12px] rounded-[42px] w-full font-semibold text-base">Apply filters</button>
        </div>

        <div className="col-span-3">
          <div className="grid grid-cols-3 gap-[24px]">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
}
