function FilterControls({ filter, setFilter }) {
    return (
      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Watched")}>Watched</button>
        <button onClick={() => setFilter("Unwatched")}>Unwatched</button>
      </div>
    );
  }
  
  export default FilterControls;
  