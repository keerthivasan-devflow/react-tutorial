import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../slices/userSlice";

const UserView = () => {
  const { data } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <>
      <h1>Fetching users data</h1>
      <ul>
        {data.length === 0 ? (
          <h1>Loading...</h1>
        ) : (
          data.map((item) => <li key={item.id}>{item.email}</li>)
        )}
      </ul>
    </>
  );
};

export default UserView;
