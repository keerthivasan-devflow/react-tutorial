import { useInfiniteQuery } from "@tanstack/react-query";
import axios, { all } from "axios";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const fetchTechnologies = ({ pageParam }) =>
  axios.get(`http://localhost:8083/technologies?_limit=10&_page=${pageParam}`);

const InfiniteScrollObserver = () => {
  let {
    data: technologies,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["technologies"],
    queryFn: fetchTechnologies,
    initialPageParam: 1,
    getNextPageParam: (lastpage, allpages) => {
      if (allpages.length < 4) return allpages.length + 1;
      else return undefined;
    },
  });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) fetchNextPage();
  }, [inView]);

  return (
    <div>
      <h1>Infinite Scrollbar Component</h1>

      {technologies?.pages.map((page, pageIndex) => (
        <div key={pageIndex}>
          {page?.data.map((item) => (
            <div className="card-container" key={item.id}>
              <h3>
                {item.id} - {item.name}
              </h3>
              <p>{item.description}</p>
              <p>{item.category}</p>
            </div>
          ))}
        </div>
      ))}

      <div ref={ref}>
        {isFetchingNextPage ? "Loading..." : "No More Records!"}
      </div>
    </div>
  );
};

export default InfiniteScrollObserver;
