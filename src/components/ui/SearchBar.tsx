import { SearchIcon } from "./icons/SearchIcon";

export default function SearchBar() {
  return (
    <div className="flex bg-gray-100 items-center pl-[16px] p-[8px] gap-[8px] rounded-full shadow-[0px_3px_18.1px_0px_#5B7BC14A] min-w-[536px]">
      <input className="h-full text-base flex-1" type="text" placeholder="Search"/>

      <div className="rounded-full bg-navy-900 h-[40px] w-[40px] flex items-center justify-center">
        <SearchIcon />
      </div>
    </div>
  )
}