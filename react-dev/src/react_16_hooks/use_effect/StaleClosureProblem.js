function StaleClosureProblem() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setCount(count + 1); // This creates a stale closure issue — so provide functional update like setCount(prev => prev + 1)
    }, 1000);
  }, []);

  return <h1>{count}</h1>;
}

export default StaleClosureProblem;

// Code Explanation
// 1. count is initially set to 0.
// 2. When the component mounts, the useEffect always runs on initial render.
// 3. Inside the effect, setInterval registers a callback that will execute every 5 seconds.
// 4. At this point, the callback has captured the count value from the initial render — 0.
// 5. After 5 seconds, the interval callback executes —  setCount(count + 1)
// 6. Since the callback captured count = 0, this becomes — setCount(0 + 1) — So count becomes 1.
// 7. The component re-renders with count = 1. However, the useEffect does not run again  because its dependency array is empty.
// 8. The existing interval callback still has access to the old count value (0). Therefore, on the next tick, it again executes setCount(0 + 1)
// 9. As a result, the state remains 1 instead of becoming 2, 3, 4, and so on. This is called a stale closure.
