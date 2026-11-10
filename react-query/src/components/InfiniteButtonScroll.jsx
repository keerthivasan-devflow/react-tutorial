import { useInfiniteQuery } from "@tanstack/react-query";
import axios, { all } from "axios";

const fetchTechnologies = ({ pageParam }) =>
  axios.get(`http://localhost:8083/technologies?_limit=10&_page=${pageParam}`);

const InfiniteButtonScroll = () => {
  let {
    data: technologies,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["technologies"],
    queryFn: fetchTechnologies,
    initialPageParam: 1,
    getNextPageParam: (lastpage, allpages) => {
      if (allpages.length < 4) return allpages.length + 1;
      else return undefined;
    },
  });

  return (
    <div>
      <h1>Infinite Scroll</h1>

      {technologies?.pages.map((page, pageIndex) => (
        <div key={pageIndex}>
          {page?.data.map((technology) => (
            <div className="card-container" key={technology.id}>
              <h3>
                {technology.id} - {technology.name}
              </h3>
              <p>{technology.description}</p>
              <p>{technology.category}</p>
            </div>
          ))}
        </div>
      ))}

      <button
        type="button"
        className="btn"
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage}
      >
        {hasNextPage ? "Load More" : "No More Data"}
      </button>
    </div>
  );
};

export default InfiniteButtonScroll;
