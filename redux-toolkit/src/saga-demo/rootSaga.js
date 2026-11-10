import { call, put, takeEvery } from "redux-saga/effects";

const fetchUser = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  return response.json();
};

// call() is used to invoke a function (typically a function that returns a promise
// or performs an asynchronous operation) in a saga.

// It is like calling a function, but it allows Redux-Saga to keep track of the execution and
// pause the saga until the promise resolves (or rejects).

// It ensures that asynchronous functions are executed and handled correctly within the saga's flow.
function* fetchUserSaga() {
  try {
    const data = yield call(fetchUser);
    yield put({ type: "data/fetchUserSuccess", payload: data }); // put() - dispatch an action to the Redux store.
  } catch (error) {
    yield put({ type: "data/fetchUserFailure", payload: error });
  }
}

// Watcher Saga: watches for actions dispatched to the store
function* rootSaga() {
  yield takeEvery("data/fetchUserRequest", fetchUserSaga); // Listen for 'fetchUserRequest' actions
}

export default rootSaga;
