## createAsyncThunk(type, callback, options)

A function that accepts an action type string and a callback function that should return a promise. It generates promise lifecycle action types based on the action type prefix that you pass in, and returns a thunk action creator that will run the promise callback and dispatch the lifecycle actions based on the returned promise.

- createAsyncThunk() automatically generates three action creators.
  - pending: 'users/fetchUsers/pending' - console.log(fetchUsers.pending.type)
  - fulfilled: 'users/fetchUsers/fulfilled' - console.log(fetchUsers.fulfilled.type)
  - rejected: 'users/fetchUsers/rejected' - console.log(fetchUsers.rejected.type)

- This callback function will be recieved with two parameters
  - Passing a single value directly like ID or Passing multiple value in an object - {status: 'active', sortBy: 'name'}
  - Note: `dispatch(id) or dispatch({status: 'active', sortBy: 'name'})`
  - Thunk API object
