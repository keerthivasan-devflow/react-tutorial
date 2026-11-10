// Example 3: Previous value stored in a ref
import { useState, useEffect, useRef } from "react";

const PreviousValueExample = () => {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(null);

  useEffect(() => {
    prevCountRef.current = count; // update ref after each render
  }, [count]);

  return (
    <div className="border w-125 p-3">
      <p>Current Count - {count}</p>
      <p>Previous Count - {prevCountRef.current}</p>
      <button
        className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
        onClick={() => setCount((c) => c + 1)}
      >
        Increment
      </button>
    </div>
  );
};

export default PreviousValueExample;

// Note:
// 1. prevCountRef.current persists the previous value across renders.
// 2. It doesn’t trigger re-renders when updated, so it’s perfect for tracking history.
// 3. The actual rendering still depends on count (state), not the ref.
