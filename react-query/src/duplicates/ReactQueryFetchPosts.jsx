import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// Here you’re explicitly awaiting the promise and extracting the 'data' property.
// The useQuery hook will then give you 'posts' directly as the parsed JSON (no need for .data later).
// posts.map(post => ...)

const fetchPosts = async () => {
  const { data } = await axios.get("http://localhost:8083/posts");
  return data;
};

const ReactQueryFetchPosts = () => {
  let {
    data: posts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Oops, Something went wrong</h1>;

  return (
    <div className="tech-container">
      <h1>Test Demo Page Component</h1>
      {posts.map((post) => (
        <div className="tech-block" key={post.id}>
          <h3>{`${post.id}. ${post.title}`}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
};

export default ReactQueryFetchPosts;
