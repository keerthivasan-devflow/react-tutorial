## useEffect(setupCode, dependencies)

- Setup code: The function you pass into effect runs after your component mounts, and again after every render where the dependencies change.

- Cleanup code: If your effect returns a function, React will run that cleanup function before running the effect again, and also when the component unmounts. [Note: The cleanup-before-setup pattern prevents memory leaks and ensures your effect always reflects the latest props or state]

## useEffect() will be executed after commit phase

- The Passive Effects Phase (Browser Paint & Cleanup):
  - On initial mount, since there's no previous dependency snapshot, React always runs the effect setup.
  - If there is any state update → Component re-renders → then render phase and commit phase happen.
  - On subsequent commits, if dependencies change:
    - Cleanup runs with old props or state.
    - Setup runs with new props or state.
  - If dependencies don't change, the effect doesn't run again.
  - On unmount → cleanup runs one final time.

- Note: cleanup isn’t only for unmount, it also runs before re‑running the effect.
- Your cleanup logic should be symmetrical to the setup logic. The cleanup function will execute even if its logic is not symmetrical to the setup logic.

## Keeping the technical logic inside the component

Advantages

- The function is accessible only within the component.
- It can directly access component-specific variables and state setters, such as setUsers.
- It makes sense when the function is specifically designed for this component.

Disadvantage

- The function gets recreated whenever the component renders.

## Keeping fetchUsers outside the component

Advantages

- The function is created only once when the module is evaluated, rather than on every component render.
- It can be reused by multiple components.
- It separates API-fetching logic from component-specific logic.
- It is easier to test independently.

## About Dependency Array

1. No dependency array → the useEffect() runs after every render.
2. An empty dependency array [] → the useEffect() runs only once after the component mounts.
3. Remove unnecessary object or array or function dependencies. Instead, create it inside the useEffect() or memoize it.
   - Primitive Dependencies are compared by value using Object.is().
   - Objects, arrays and functions are compared by reference using Object.is().
   - Creating a new object or array during every render produces a new reference, even if its contents are identical.

{ sort: "asc", page: 1 } is created fresh during every render. In JavaScript, objects and arrays are compared by reference, not by value. Even if the content looks identical, each render produces a new reference in memory.

## Direct State Update vs Functional State Update - "Updating state based on previous state from an Effect"

- Direct update - setState(state + 1) require the state in dependencies, which causes performance issues like infinite loop or unnecessary re-renders if done incorrectly. This also causes a **stale closure problem**. `DirectUpdate.js`

- Functional update - setState(prev => prev + 1) are safe inside effects, even no need to add the state variable to dependency array. The safe practice is to use functional updates or conditional guards when state changes are required inside an effect.

- Functional updates don’t magically eliminate the need for dependency arrays in all cases.
- Functional updates solve the stale closure problem, not the dependency tracking problem.
- Functional updates are not tied to timers, but can also occur w/ event handlers and other callbacks — they’re simply a safer way to update state based on its previous value.

## Why Functional Updates Are Helpful

1. Avoid stale closures: If you rely on 'count' directly inside async callbacks, you might capture an outdated value. Functional updates always use the latest state.

2. Dependency simplification: Because you’re not referencing 'count' inside the effect, no need to list it in the dependency array.

```js
// Example 1: Problematic Direct State Update - Infinite Loop
useEffect(() => {
  setCount(count + 1); // The effect itself updates count, which causes an infinite loop.
}, [count]);

// Example 2: Solution For Problematic Direct State Update - Conditional Gaurd To Break Cycle.
useEffect(() => {
  if (count < 5) {
    setCount(count + 1);
  }
}, [count]);

// Example 3: Solution For Problematic Direct State Update - Functional Update
// You may have question like how without dependencies change, still useEffect runs repeatedly?
// Answer: The interval callback is what keeps updating the state, not repeated effect executions.
// Because on initial render - Effect runs which registers the setInterval callback in the browser
useEffect(() => {
  const id = setInterval(() => {
    setCount((prev) => prev + 1); // The effect runs only once (on mount), but the state updates correctly every tick
  }, 1000);

  return () => clearInterval(id);
}, []);
```

## Dependency Tracking Problem

React’s useEffect dependency array tells React when to re-run the effect. If your effect logic depends on certain values (props, state, derived data), you must include them in the dependency array. Otherwise, React won’t re-run when those values change → leading to bugs or incorrect behaviour.

```js
// Important Note:
// When using a functional state updater inside useEffect(), the previous state received through the updater parameter doesn't
// need to be included in the dependency array. However, other reactive values used inside the effect, such as props and state
// variables, must be included if they are read directly.

// Note: 'step' is passed via prop
function StepCounter({ step }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount((prev) => prev + step); // depends on 'step'
  }, [step]); // ✅ must track 'step'
}
```

## My Effect runs after every re-render vs My useEffect() keeps re-running in an infinite cycle

- You update state inside the effect without a guard.
- You use non‑stable values (arrays or objects or functions) in the dependency array.
- You omit the dependency array and cause re‑renders.

## Questions

1. Does useEffect run whenever a component re-renders?
2. What happens if we pass an array or object to the dependency array?
3. Does useEffect compare values using shallow or deep comparison?
4. What are three situations that can cause useEffect to re-render unnecessarily in React?
5. What is state closure problem? - The callback captured an outdated value of count and never sees the updated one.
