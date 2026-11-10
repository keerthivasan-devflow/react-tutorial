import { useState } from "react";

let initialValue = 0;

const Counter = () => {
  const [count, setCount] = useState(initialValue);

  const IncrementCount = () => {
    setCount(count + 1);
  };

  const DecrementCount = () => {
    setCount(count - 1);
  };

  const ResetCount = () => {
    setCount(initialValue);
  };

  const updateCountQuintiple = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };

  return (
    <div className="border border-gray-500 w-125 m-3 p-3 text-center">
      <h1 className="font-semibold text-xl m-2">Counter Functionality</h1>
      <p className="m-2">Count - {count}</p>
      <section className="flex gap-2 justify-center">
        <button
          type="button"
          className="border p-2 border-gray-500 text-gray-500 cursor-pointer"
          onClick={IncrementCount}
        >
          Increment
        </button>
        <button
          type="button"
          className="border p-2 border-gray-500 text-gray-500 cursor-pointer"
          onClick={DecrementCount}
        >
          Decrement
        </button>
        <button
          type="button"
          className="border p-2 border-gray-500 text-gray-500 cursor-pointer"
          onClick={ResetCount}
        >
          Reset
        </button>
        <button
          type="button"
          className="border p-2 border-gray-500 text-gray-500 cursor-pointer"
          onClick={updateCountQuintiple}
        >
          Increment Quintiple
        </button>
      </section>
    </div>
  );
};

export default Counter;
