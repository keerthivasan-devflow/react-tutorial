import { useState } from "react";

function OldValueLogger() {
  let [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    // count = count + 1; // Never mutate state directly
    console.log("After setCount = ", count); // Note: Logs the old value, not the updated one - because calls to useState is ASYNC
  }

  return (
    <div className="border border-gray-500 p-4 w-125 text-center m-3">
      <h1 className="font-semibold text-xl m-2">Old Value Logger Component</h1>
      <button
        className="border border-gray-500 text-gray-500 p-2 cursor-pointer"
        onClick={handleClick}
      >
        Count - {count}
      </button>
    </div>
  );
}

export default OldValueLogger;
