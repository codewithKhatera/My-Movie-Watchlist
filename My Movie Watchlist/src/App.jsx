import { useState } from "react";
import "./App.css";
import AddMovieForm from "./components/AddMovieForm";
import FilterControls from "./components/FilterControls";
import MovieList from "./components/MovieList";
import Summary from "./components/Summary";

function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("All");

  const handleAddMovie = (title, genre) => {
    const newMovie = {
      id: crypto.randomUUID(),
      title,
      genre,
      watched: false,
    };

    setMovies([...movies, newMovie]);
  };

  const handleToggle = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  };

  const handleDelete = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  // Derived State
  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = movies.filter((m) => !m.watched).length;

  return (
    <div className="app">
      <h1 className="logo">🎬 Movie Watchlist</h1>

      <AddMovieForm onAdd={handleAddMovie} />

      <FilterControls filter={filter} setFilter={setFilter} />

      <Summary
        total={totalMovies}
        watched={watchedCount}
        unwatched={unwatchedCount}
      />

      {filteredMovies.length === 0 && (
        <p className="empty">No movies found. Add one!</p>
      )}

      {totalMovies > 0 && watchedCount === totalMovies && (
        <p className="done">🎉 You watched everything!</p>
      )}

      <MovieList
        movies={filteredMovies}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
