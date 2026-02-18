function Summary({ total, watched, unwatched }) {
    return (
      <div className="summary">
        <p>Total: {total}</p>
        <p>Watched: {watched}</p>
        <p>Unwatched: {unwatched}</p>
      </div>
    );
  }
  
  export default Summary;
  