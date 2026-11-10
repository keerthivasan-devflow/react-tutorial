import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

const fetchMovie = (movieId) =>
  axios.get(`http://localhost:8083/movies/${movieId}`);

const ReactQueryById = () => {
  let { movieId } = useParams();
  let { data } = useQuery({
    queryKey: ["movie", movieId],
    queryFn: () => fetchMovie(movieId),
  });

  const { name, director, reviews } = data?.data || {};

  return (
    <div className="card-container">
      <h3>{name}</h3>
      <p>Director : {director}</p>
      <p>Review : {reviews}</p>
    </div>
  );
};

export default ReactQueryById;
