import { useContext } from "react";
import { CounterContext } from "./CounterReducer";

const ReducerC = () => {
  const { currentState, dispatch } = useContext(CounterContext);
  return (
    <div>
      <p className="text-center">Reducer C - {currentState}</p>
      <div className="flex gap-4 justify-center">
        <button
          className="border px-4 py-2"
          onClick={() => {
            dispatch("increment");
          }}
        >
          Increment
        </button>
        <button
          className="border px-4 py-2"
          onClick={() => {
            dispatch("decrement");
          }}
        >
          Decrement
        </button>
        <button
          className="border px-4 py-2"
          onClick={() => {
            dispatch("reset");
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ReducerC;
