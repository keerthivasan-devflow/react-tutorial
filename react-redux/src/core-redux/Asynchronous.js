import { applyMiddleware, createStore } from "redux";
import axios from "axios";
import { thunk } from "redux-thunk";

const initialState = {
  loading: false,
  error: "",
  data: [],
};

const FETCH_USER_REQUEST = "FETCH_USER_REQUEST";
const FETCH_USER_SUCCESS = "FETCH_USER_SUCCESS";
const FETCH_USER_FAILURE = "FETCH_USER_FAILURE";

const fetchUserRequest = () => {
  return {
    type: FETCH_USER_REQUEST,
  };
};

const fetchUserSuccess = (users) => {
  return {
    type: FETCH_USER_SUCCESS,
    payload: users,
  };
};

const fetchUserFailure = (error) => {
  return {
    type: FETCH_USER_FAILURE,
    payload: error,
  };
};

const fetchUsersReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_USER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: "",
      };
    case FETCH_USER_FAILURE:
      return {
        ...state,
        loading: false,
        data: [],
        error: action.payload,
      };
    default:
      return state;
  }
};

// Example 1: Action creator implemented using axios
const fetchUsers = () => {
  return (dispatch) => {
    dispatch(fetchUserRequest()); // Note: We don't really need this function call and its related code!
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        const users = res.data;
        dispatch(fetchUserSuccess(users));
      })
      .catch((error) => dispatch(fetchUserFailure(error)));
  };
};

// Example 2: Action creator implemented using async/await keyword
// const fetchUsers2 = () => {
//   return async (dispatch) => {
//     dispatch(fetchUserRequest());
//     try {
//       const response = await fetch("https://jsonplaceholder.org/users");
//       const users = await response.json();
//       dispatch(fetchUserSuccess(users.map((user) => user.email)));
//     } catch (err) {
//       dispatch(fetchUserFailure(err));
//     }
//   };
// };

const store = createStore(fetchUsersReducer, applyMiddleware(thunk));

store.subscribe(() => console.log(store.getState()));
store.dispatch(fetchUsers());
