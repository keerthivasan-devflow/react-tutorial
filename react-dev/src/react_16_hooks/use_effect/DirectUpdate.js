// Example 1: Problematic Scenario - Direct State Update | Causes an Infinite Loop
import { useState, useEffect } from "react";

function DirectUpdate() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1); // Note: direct update and also dependency changes which creates an infinite loop!
  }, [count]); // Note: depends on `count`

  return <h1>{count}</h1>;
}

export default DirectUpdate;

// Explanation: How DirectUpdate component renders
// step 1: Component Renders
// step 2: Count starts at 0.
// step 3: useEffect() runs → sets count to 1.
// step 4: State changes → Component re-renders → React checks the dependency array of useEffect → effect runs again.
// step 5: useEffect() sets count to 2 → repeat forever.

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      setCount(count + 1);
    }, 3000);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={handleClick}>Increment After 3 Seconds</button>
    </>
  );
}
