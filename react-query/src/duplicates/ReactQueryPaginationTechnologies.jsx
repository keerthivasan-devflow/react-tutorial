import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const fetchTechnologies = async (pageNumber, limit) => {
  let response = await axios.get(
    `http://localhost:8083/technologies?_limit=${limit}&_page=${pageNumber}`,
  );
  return {
    data: response.data,
    totalCount: parseInt(response.headers["x-total-count"], 10),
  };
};

const ReactQueryPaginationTechnologies = () => {
  let [page, setPage] = useState(1);
  let [limit] = useState(5);

  let {
    data: technologies,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["technologies", page, limit],
    queryFn: () => fetchTechnologies(page, limit),
    placeholderData: keepPreviousData, // To avoid flickering
  });

  if (isLoading) return <h1>Please wait while we fetch info</h1>;
  if (isError) return <h1>Oops, Unexpected error encountered!</h1>;

  const totalPages = Math.ceil(technologies.totalCount / limit);

  return (
    <>
      <h1>React Query Fetch | Pagination</h1>

      <button
        type="button"
        className="btn"
        onClick={() => setPage((prev) => prev - 1)}
        disabled={page === 1}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
        <button
          type="button"
          className="btn"
          style={{
            backgroundColor: page === pageNumber ? "#272525" : "inherit",
            color: page === pageNumber ? "#fff" : "inherit",
            fontWeight: page === pageNumber ? "bold" : "normal",
          }}
          disabled={page === pageNumber}
          onClick={() => setPage(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
      <button
        type="button"
        className="btn"
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>

      <div className="box-container">
        {technologies?.data.map((technology) => (
          <div key={technology.id} className="card-container">
            <h3>
              {technology.id} - {technology.name}
            </h3>
            <p>{technology.description}</p>
            <p>{technology.category}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ReactQueryPaginationTechnologies;
