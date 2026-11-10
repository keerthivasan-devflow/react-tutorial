import { useEffect, useReducer } from "react";

let initialState = {
  loading: true,
  error: "",
  users: [],
};

const ReducerFetchData = () => {
  let reducer = (state, action) => {
    switch (action.type) {
      case "FETCH_REQUEST": {
        return { ...state, loading: true, error: null };
      }
      case "FETCH_SUCCESS":
        return {
          ...state,
          loading: false,
          error: null,
          users: action.payload,
        };

      case "FETCH_FAILURE":
        return {
          ...state,
          loading: false,
          error: "Something went wrong!",
          users: [],
        };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    dispatch({ type: "FETCH_REQUEST" });
    try {
      const response = await fetch("https://jsonplaceholder.org/users");
      const data = await response.json();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_FAILURE" });
    }
  };

  let lists = state.users;
  return (
    <div className="border w-125 p-3">
      <h1 className="text-center font-semibold text-xl">
        Fetching Data using useReducer()
      </h1>
      <ul>
        {state.loading
          ? "Loading now...."
          : lists.map((user) => (
              <li key={user.id}>
                {user.firstname.length === 4 && user.firstname}
              </li>
            ))}
      </ul>
      {state.error
        ? "Oops! You may have encountered an error while fetching info"
        : null}
    </div>
  );
};

export default ReducerFetchData;
