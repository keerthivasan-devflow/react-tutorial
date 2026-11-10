import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
} from "../actions/fetchUsers";

const FakeUserData = () => {
  const { loading, data, error } = useSelector((store) => store.fetchUser);
  const dispatch = useDispatch();

  const fetchUser = async () => {
    dispatch(fetchUserRequest());
    try {
      const response = await fetch("https://jsonplaceholder.org/users");
      const users = await response.json();
      dispatch(fetchUserSuccess(users));
    } catch (error) {
      dispatch(fetchUserFailure(error));
    }
  };

  useEffect(() => {
    fetchUser();
  }, [dispatch]);

  return (
    <div className="border-2 p-3 w-[300px] flex flex-col gap-2">
      <h1 className="text-center font-semibold">Fetch Fake Users</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <ol className="p-6" style={{ listStyle: "decimal" }}>
          {data.map((user) => (
            <li key={user.id}>{user.email}</li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default FakeUserData;
