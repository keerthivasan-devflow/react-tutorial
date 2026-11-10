import { useReducer } from "react";

const initialCounterState = {
  counter: 0,
  dualCounter: 10,
};

const counterReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT_COUNTER_ONE":
      return {
        ...state,
        counter: state.counter + action.payload,
      };
    case "DECREMENT_COUNTER_ONE":
      return {
        ...state,
        counter: state.counter - action.payload,
      };
    case "INCREMENT_COUNTER_TWO":
      return {
        ...state,
        dualCounter: state.dualCounter + action.payload,
      };
    case "DECREMENT_COUNTER_TWO":
      return {
        ...state,
        dualCounter: state.dualCounter - action.payload,
      };
    case "RESET":
      return initialCounterState;
    default:
      return state;
  }
};

const ComplexReducer = () => {
  const [count, dispatch] = useReducer(counterReducer, initialCounterState);

  return (
    <div className="border w-125 p-3">
      <h1 className="text-center font-semibold text-xl">
        Complex Reducer Counter
      </h1>
      <h3 className="text-center">First Counter - {count.counter} </h3>
      <h3 className="text-center">Second Counter - {count.dualCounter}</h3>
      <div className="flex flex-col items-center gap-3 mt-4">
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() =>
            dispatch({ type: "INCREMENT_COUNTER_ONE", payload: 1 })
          }
        >
          Counter Increment
        </button>

        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() =>
            dispatch({ type: "DECREMENT_COUNTER_ONE", payload: 1 })
          }
        >
          Counter Decrement
        </button>

        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() =>
            dispatch({ type: "INCREMENT_COUNTER_TWO", payload: 10 })
          }
        >
          Dual Counter Increment
        </button>

        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() =>
            dispatch({ type: "DECREMENT_COUNTER_TWO", payload: 10 })
          }
        >
          Dual Counter Decrement
        </button>

        <button
          className="w-56 border border-red-300 px-4 py-2 rounded text-red-600 hover:bg-red-50"
          onClick={() => dispatch({ type: "RESET" })}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ComplexReducer;
