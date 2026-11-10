import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData,
} from "react-router-dom";

// Loader function: fetch data before rendering
async function usersLoader() {
  const res = await fetch("/api/users");
  return res.json();
}

// Component: consumes loader data directly
function Users() {
  const users = useLoaderData(); // data is ready here
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

// Router config
const router = createBrowserRouter([
  {
    path: "/users",
    element: <Users />,
    loader: usersLoader,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
