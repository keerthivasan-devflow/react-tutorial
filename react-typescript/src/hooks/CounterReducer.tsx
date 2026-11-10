import { useReducer } from "react";

type InitialStateProps = {
  count: number;
};

type ActionProps = {
  type: "increment" | "decrement";
  payload: number;
};

type ResetProps = {
  type: "reset";
};

type CounterProps = ActionProps | ResetProps;

function CounterReducer() {
  let initialState = {
    count: 0,
  };

  let reducer = (state: InitialStateProps, action: CounterProps) => {
    switch (action.type) {
      case "increment":
        return { ...state, count: state.count + action.payload };
      case "decrement":
        return { ...state, count: state.count - action.payload };
      case "reset":
        return initialState;
      default:
        return state;
    }
  };

  let [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h1>useReducer() Hook Component</h1>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment", payload: 5 })}>
        Increment
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: 10 })}>
        Decrement
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default CounterReducer;
