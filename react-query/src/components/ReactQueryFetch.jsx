import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";

// Note: This returns the entire Axios response object which includes data, status, headers, etc.
// since you didn’t unwrap data, inside your component you must access movies.data
const fetchMovies = () => axios.get("http://localhost:8083/movies");

const ReactQueryFetch = () => {
  let {
    data: movies,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["movies"],
    queryFn: fetchMovies,
  });

  if (isLoading) return <h1>Please wait while we fetch info</h1>;
  if (isError) return <h1>Oops, unexpected error encountered!</h1>;

  return (
    <div className="container">
      <h1>React Tanstack Query Fetch</h1>
      <ul className="movies">
        {movies?.data.map((movie) => (
          <Link key={movie.id} to={`/react-query-fetch/${movie.id}`}>
            <li>{movie.name}</li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default ReactQueryFetch;
