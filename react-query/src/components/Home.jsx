import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const fetchPosts = () => axios.get(" http://localhost:8083/posts");

// Create a new post
const createNewPost = (newPost) =>
  axios.post("http://localhost:8083/posts", newPost);

const deletePost = (id) => axios.delete(`http://localhost:8083/posts/${id}`);

const Home = () => {
  let [newPostTitle, setNewPostTitle] = useState("");
  let [newPostContent, setNewPostContent] = useState("");

  const queryClient = useQueryClient();

  const { data: posts } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
  });

  // Create Mutation

  const createMutation = useMutation({
    mutationFn: createNewPost,
    onSuccess: (newData) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: (newData) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleCreatePost = () => {
    createMutation.mutate({ title: newPostTitle, content: newPostContent });
  };

  const handleDeletPost = (id) => {
    if (confirm("Are you sure?")) deleteMutation.mutate(id);
  };

  return (
    <div>
      <h1>Home Page Component</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCreatePost();
          setNewPostTitle("");
          setNewPostContent("");
        }}
        className="form-container"
      >
        <input
          type="text"
          placeholder="Enter Title"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
          className="form-input"
        />
        <input
          type="text"
          placeholder="Enter Content"
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          className="form-input"
        />
        <button type="submit" className="btn primary">
          Create Post
        </button>
      </form>

      {posts?.data.map((post) => (
        <div key={post.id} className="row">
          <h3 className="row-title">
            {post.id}. {post.title}
          </h3>
          <button type="button" className="action-btn">
            Edit
          </button>
          <button
            type="button"
            className="action-btn"
            onClick={() => handleDeletPost(post.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Home;
