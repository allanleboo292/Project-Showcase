function SearchBar({ searchTerm, onSearchChange }) {
    return (
        <div className="search-bar">
            <input
            type = "text" 
            placeholder = "search projects"
            aria-label = "search projects"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            />
        </div>
    );
}

export default SearchBar;