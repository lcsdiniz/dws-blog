import SearchBar from "../ui/SearchBar";

export default function Header() {
  return (
    <header>
      <div>
        <img src="/dws-logo.svg" alt="Logo" />
      </div>
      
      <SearchBar />
    </header>
  )
}