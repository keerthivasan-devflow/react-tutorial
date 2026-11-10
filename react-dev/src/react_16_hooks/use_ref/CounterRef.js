import { useRef } from "react";

const CounterRef = () => {
  const countRef = useRef(0);

  const updateCount = () => {
    countRef.current = countRef.current + 1;
    console.log(countRef.current);
  };

  return (
    <>
      <div className="border w-125 p-3">
        <h1>useRef Count - {countRef.current}</h1>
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

export default CounterRef;
