// Example 1: Timer ID stored in a ref
import { useEffect, useRef, useState } from "react";

const TimerExample = () => {
  const [timer, setTimer] = useState(0);

  const intervalRef = useRef(null);

  useEffect(() => {
    // const interval = setInterval(() => { setTimer(timer => timer + 1) }, 1000)
    intervalRef.current = setInterval(() => {
      setTimer((timer) => timer + 1);
    }, 1000);
    return () => {
      // clearInterval(interval)
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="border border-gray-500 w-75 p-3">
      <h3 className="text-center font-semibold">Timer - {timer}</h3>
      <button
        className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
        onClick={() => {
          clearInterval(intervalRef.current);
        }}
      >
        Stop Timer
      </button>
      {/* <button onClick={() => { clearInterval(interval) }}>Function Clear Interval</button> */}
    </div>
  );
};

export default TimerExample;

// Note:
// 1. intervalRef.current holds the timer ID.
// 2. Even if the component re-renders, the ref still points to the same timer ID.
// 3. Mutating intervalRef.current is safe because it doesn’t affect rendering — React doesn’t need to re-render when the timer ID changes
