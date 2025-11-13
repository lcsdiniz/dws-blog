import SearchBar from "../ui/SearchBar";
import "../../styles/layout/_header.scss";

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