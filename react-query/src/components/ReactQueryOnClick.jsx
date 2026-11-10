import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchMovies = async () => {
  const { data } = await axios.get("http://localhost:8083/movies");
  return data;
};

// Note: When you switch nav links, your ReactQueryOnClick component unmounts and remounts. On remount, React Query
// checks the cache for ["movies"]. Since it exists, it injects that cached data into data right away.
const ReactQueryOnClick = () => {
  let {
    data: movies,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["movies"],
    queryFn: fetchMovies,
    // enabled: false,
  });

  if (isLoading) return <h1>Please wait while we fetch info</h1>;
  if (isError) return <h1>Oops, unexpected error encountered!</h1>;

  return (
    <div className="container">
      <h1>React Tanstack Query Fetch | Button Click</h1>
      <ul className="movies">
        {movies.map((movie) => (
          <li key={movie.id}>{movie.name}</li>
        ))}
      </ul>
      <button type="button" onClick={refetch}>
        Load Data
      </button>
    </div>
  );
};

export default ReactQueryOnClick;
