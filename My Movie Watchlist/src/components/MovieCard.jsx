function MovieCard({ movie, onToggle, onDelete }) {
    return (
      <div className="movie-card">
        <h3>{movie.title}</h3>
        <p>{movie.genre}</p>
  
        <span
          className={
            movie.watched ? "badge watched" : "badge unwatched"
          }
        >
          {movie.watched ? "Watched" : "Unwatched"}
        </span>
  
        <div className="actions">
          <button onClick={() => onToggle(movie.id)}>
            Toggle
          </button>
  
          <button
            className="delete"
            onClick={() => onDelete(movie.id)}
          >
            Delete
          </button>
        </div>
      </div>
    );
  }
  
  export default MovieCard;
  