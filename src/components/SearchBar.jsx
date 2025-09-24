export default function SearchBar({ search, setSearch, setSort }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="none">Sort by...</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
}
