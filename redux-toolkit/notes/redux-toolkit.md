## Redux Toolkit was originally created to help address three common concerns

- Configuring a redux store is too complicated
- I have to add a lot of packages to get Redux to do anything useful
- Redux requires too much boilerplate code — action creators and reducers logic

## Redux Toolkit Overview

- The recommended approach is to divide the entire state into separate slices.
- Redux Toolkit offers excellent TS support with APIs(minimize the number of types you have to define in your code).
- Either directly mutate the state (or) return a new state(complete object) in Redux Toolkit.
- RTK Query can eliminate the need to write any thunks, reducers, action creators, or effect hooks to manage fetching data and tracking loading state.

## createSlice()

```js
createSlice({
    name: string,     // Name of the slice. Generated action type constants will use this as a prefix.
    initialState: {}, // The initial state for the reducer
    reducers: {},     // An object of "case reducers". Key names will be used to generate actions.
    extraReducers?: () => void, // A "builder callback" function used to add more reducers
    reducerPath?: string, // A preference for the slice reducer's location, used by `combineSlices` and `slice.selectors`. Defaults to `name`.
    selectors?:{} // An object of selectors, which receive the slice's state as their first parameter.
})
```

## configureStore()

- configureStore accepts a single configuration object parameter.

```js
configureStore({
  reducer: {},
  middleware: () => {},
  devTools:
    "boolean or configuring object for enabling or disabling the devTool",
  preloadedState: {},
  enhancers,
});
```

- `configureStore()` sets up a well-configured Redux store with a single function call, including combining reducers, adding the thunk middleware, and setting up the Redux DevTools integration and more. At the same time, configureStore provides the options to let users modify any of those default behaviors (like turning off thunks and adding sagas, or disabling the DevTools in production)

  In Redux toolkit, configureStore() applies set of middlewares when you define a store to handle common functionality
  Therefore by default, middlewares returns an array and our custom middlewares also returns an array so we concate them
  instead of mutating it. [redux-thunk, redux-immutable-state-invariant, redux-serializable-state-invariant]

## Questions

1. Is it beneficial to store all the data in a single object?
2. What are the three fundamental principles of Redux?
3. How can we link our store to a React component?
4. Is Redux essential for a React application?
5. What are the alternative packages available for state management?
6. What is the difference between Redux & Redux Toolkit?
7. The Redux Store can be provided to either a specific portion of the app or the entire app.
8. What is the different between handleClick(), () => handleClick()?
9. How do we update the state in both core-redux and Redux Toolkit?
10. What is the difference between initialState & preloadedState?
11. What is proxy object? What is current() in redux tookit?

## Timeline

- 00.00.00 - Part 1 | Redux Introduction (or) Overview
- 00.07.15 - Part 2 | Redux Website Go-through
- 00.14.35 - Part 3 | Redux Core Principles Explanation
- 00.44.35 - Part 4 | Redux Toolkit Setup
