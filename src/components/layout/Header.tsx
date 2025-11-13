import SearchBar from "../ui/SearchBar";

export default function Header() {
  return (
    <header className="bg-gray-100 flex justify-between items-center p-7 h-88px border-b-[1px] border-b-gray-300">
      <div>
        <img src="/dws-logo.svg" alt="Logo" />
      </div>
      
      <SearchBar />
    </header>
  )
}