import { useEffect, useState } from "react";

function FunctionalUpdate() {
  const [count, setCount] = useState(0);

  console.log("Component runs");

  useEffect(() => {
    console.log("Effect runs");
    setInterval(() => {
      console.log("Interval callback runs");
      setCount((prev) => prev + 1);
    }, 1000);
  }, []);

  return <h1>{count}</h1>;
}

export default FunctionalUpdate;

// Note: Here component and interval callbacks are re-running repeatedly but not useEffect().
