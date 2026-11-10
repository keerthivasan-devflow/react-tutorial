import { useRef, useState } from "react";

// The actual ref value is changing, but there is no re-render to display the new value.
// but useState triggers re-render and updates the UI with latest count value.
// However normalVar is always set to '0' because it's re-created when component re-renders.
import { useRef } from "react";

const CounterRef_02 = () => {
  const countRef = useRef(0);
  const [count, setCount] = useState(0);
  let normalVar = 0;

  const updateCount = () => {
    normalVar = normalVar + 1; // always 0
    countRef.current = countRef.current + 1;
    setCount(count + 1);
    console.log(countRef.current);
  };

  return (
    <>
      <div className="border w-125 p-3">
        <p>normalVar Count - {normalVar}</p>
        <p>useRef Count - {countRef.current}</p>
        <p>useState Count - {count}</p>
        <button
          className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
          onClick={updateCount}
        >
          Click
        </button>
      </div>
    </>
  );
};

export default CounterRef_02;
