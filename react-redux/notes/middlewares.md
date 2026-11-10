## Middlewares

A middleware is a function that sits between dispatching an action and the moment it reaches the reducer. redux-logger logs the previous state, the action, and the next state after the reducer runs.

1. Logging - Prints every action and the resulting state to the console. Helps developers debug state changes clearly.
2. Asynchronous Operations
   - Without middleware, Redux is limited to synchronous state updates with plain objects.
   - Middleware like redux-thunk or redux-saga allows you to dispatch functions or handle side effects.
3. Error Handling - Middleware can catch errors during dispatch and log them or send them to monitoring tools.
4. Custom Behavior - You can write your own middleware to enforce rules.

## Redux-thunk Middleware

- Reference - https://redux.js.org/usage/writing-logic-thunks
- The word "thunk" is a programming term that means "a piece of code that does some delayed work".
- A thunk action creator is a function that may have some arguments, and returns a new thunk function. This function can interact with a Redux store's dispatch and getState methods.
- A thunk function is a function that accepts two arguments: the Redux store dispatch method, and the Redux store getState method.
- Thunk creator function can be used for general purpose. This can contain both synchronous and asynchronous logic.
- Key Difference
  1. Without thunk → multiple dispatch calls live in the component.
  2. With thunk → multiple dispatch calls live in the action creator, keeping components clean.
- This can be useful for dispatching multiple actions in a row. If you don’t use batch(), then each dispatched action will trigger its own render cycle.

## Synchronous Redux-Thunk Logic

```js
// Example: Write this logic inside the BookView Component
// Replace the buyBook() action with the following: handlerBuyBookWithOffer
// Components decide the sequence
// Inside a React component
import { useDispatch } from "react-redux";

const BookView = () => {
  const dispatch = useDispatch();

  const handleBuyCakeWithOffer = () => {
    dispatch({ type: "BUY_CAKE" });
    dispatch({ type: "APPLY_DISCOUNT" });
    dispatch({ type: "SHOW_RECEIPT" });
  };

  return <button onClick={handleBuyCakeWithOffer}>Buy Cake With Offer</button>;
};

// Example 2: Thunk lets you move that orchestration logic into an action creator
const buyCakeWithOffer = () => {
  return (dispatch, getState) => {
    const { numberOfCakes } = getState().cake;

    if (numberOfCakes > 0) {
      dispatch({ type: "BUY_CAKE" });
      dispatch({ type: "APPLY_DISCOUNT" });
      dispatch({ type: "SHOW_RECEIPT" });
    } else {
      dispatch({ type: "OUT_OF_STOCK" });
    }
  };
};

// Your component just does
dispatch(buyCakeWithOffer());
```

## Custom Middleware Functions

```js
// Example: Series Of Nested Arrow Function
const modifyMiddleware = (store) => (next) => (action) => {
  if (action.type === "BUY_CAKE" && !action.payload) {
    const modifiedAction = { ...action, payload: 1 };
    return next(modifiedAction);
  }
  return next(action);
};

// The above function is equivalent to below
function modifyMiddleware(store) {
  return function (next) {
    return function (action) {
      if (action.type === "BUY_CAKE" && !action.payload) {
        const modifiedAction = { ...action, payload: 1 };
        return next(modifiedAction);
      }
      return next(action);
    };
  };
}
```

## Step-by-Step Code Explanation

1. store =>

- The first function receives the Redux store object.
- From here, you can access store.getState() or store.dispatch() if needed.

2. next =>

- The second function receives the next function.
- next is how you pass the action along to the next middleware in the chain (or to the reducer if no middleware left).
- If you don’t call next(action), the action is effectively blocked.

3. action =>

- The final function receives the actual action object that was dispatched.
- This is where you can inspect, modify, log, or block the action.
