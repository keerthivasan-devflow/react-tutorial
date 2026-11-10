import { useReducer, createContext } from "react";
import ReducerA from "./ReducerA";
import ReducerB from "./ReducerB";
import ReducerC from "./ReducerC";

const CounterContext = createContext();
const CounterProvider = CounterContext.Provider;
const CounterConsumer = CounterContext.Consumer;

const CounterReducer = () => {
  const initialState = 0;

  const reducer = (state, action) => {
    switch (action) {
      case "decrement":
        return state - 1;
      case "increment":
        return state + 1;

      case "reset":
        return initialState;
      default:
        return state;
    }
  };

  const [currentState, dispatch] = useReducer(reducer, initialState);
  return (
    <div className="border w-125 p-3">
      <CounterProvider value={{ currentState, dispatch }}>
        <h1 className="text-center font-semibold text-xl">
          Counter Reducer Functionality
        </h1>
        <ReducerA />
        <ReducerB />
        <ReducerC />
      </CounterProvider>
    </div>
  );
};

export default CounterReducer;
export { CounterContext, CounterProvider, CounterConsumer };
