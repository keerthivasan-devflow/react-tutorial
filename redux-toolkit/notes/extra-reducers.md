## The extraReducers "builder callback" notation

This function accepts a callback that receives a builder object as its argument to define case reducers.

```js
builder
  .addCase(...)         // 1. Exact action handlers first
  .addMatcher(...)      // 2. Pattern-based handlers next
  .addDefaultCase(...); // 3. Fallback handler last
```

- builder.addCase(action type, case reducer) - where an action type can be a string or an action creator created with createAction()
- builder.addMatcher()
- builder.addDefaultCase()

It's particularly useful for working with actions produced by createAction and createAsyncThunk.

## create.asyncThunk() | Creates an asynchronous thunk action creator.

- First argument — The asynchronous function that performs the operation, such as fetching users or generally response from server.
- Second argument — An object containing case reducers for the thunk's lifecycle actions.
