export const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-bar-container">
      <input type="text" placeholder="Search products by name..." className="search-input" onChange={(e) => onSearch(e.target.value)}/>
    </div>
  );
};