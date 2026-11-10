import { useReducer } from "react";

let initialState = {
  message: "Welcome to Big Boss Season - 10!",
};

const transformCaseReducer = (state, action) => {
  switch (action.type) {
    case "uppercase":
      return { ...state, message: state.message.toUpperCase() };

    case "lowercase":
      return { ...state, message: state.message.toLowerCase() };

    case "reset":
      return initialState;

    default:
      return state;
  }
};

function SimpleReducer() {
  const [currState, dispatch] = useReducer(transformCaseReducer, initialState);

  return (
    <div className="border w-125 p-3">
      <h1 className="text-center font-semibold text-xl">
        Simple Reducer | Text Transform Component
      </h1>
      <p className="text-center">{currState.message}</p>
      <section className="flex flex-col items-center gap-3 mt-4">
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() => dispatch({ type: "uppercase" })}
        >
          Uppercase
        </button>
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() => dispatch({ type: "lowercase" })}
        >
          Lowercase
        </button>
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>
      </section>
    </div>
  );
}

export default SimpleReducer;
