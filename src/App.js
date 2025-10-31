import React, { useState, useEffect } from "react";

const API_KEY = "1cf27bb658b714b9f4f89f88a2637a18"; 
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setError(null);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            query
          )}`
        );
        const data = await response.json();
        if (data.results) {
          setMovies(data.results);
        } else {
          setMovies([]);
          setError("No results found.");
        }
      } catch (err) {
        setError("Failed to fetch movies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div style={styles.container}>
      <h1>Movie Search</h1>
      <input
        type="text"
        placeholder="Search movies by title..."
        value={query}
        onChange={handleInputChange}
        style={styles.input}
      />

      {loading && <div style={styles.loading}>Loading...</div>}

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.movieGrid}>
        {movies.map((movie) => (
          <div key={movie.id} style={styles.movieCard}>
            {movie.poster_path ? (
              <img
                src={IMAGE_BASE_URL + movie.poster_path}
                alt={movie.title}
                style={styles.poster}
              />
            ) : (
              <div style={styles.noImage}>No Image</div>
            )}
            <h3 style={styles.title}>{movie.title}</h3>
            <p style={styles.rating}>Rating: {movie.vote_average || "N/A"}</p>
            <p style={styles.description}>
              {movie.overview
                ? movie.overview.length > 100
                  ? movie.overview.slice(0, 100) + "..."
                  : movie.overview
                : "No description available."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 800,
    margin: "0 auto",
    padding: 20,
    fontFamily: "Arial, sans-serif",
  },
  input: {
    width: "100%",
    padding: 10,
    fontSize: 16,
    marginBottom: 20,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  loading: {
    fontSize: 18,
    color: "blue",
    marginBottom: 20,
  },
  error: {
    fontSize: 16,
    color: "red",
    marginBottom: 20,
  },
  movieGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 20,
  },
  movieCard: {
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  poster: {
    width: "100%",
    borderRadius: 4,
  },
  noImage: {
    height: 270,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ddd",
    color: "#555",
    borderRadius: 4,
  },
  title: {
    fontSize: 18,
    margin: "10px 0 5px",
  },
  rating: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#333",
  },
};

export default App;
