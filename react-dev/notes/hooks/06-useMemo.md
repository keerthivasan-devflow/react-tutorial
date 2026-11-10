## useMemo(calculateValue, dependencies)

- Usage
  - Skipping expensive recalculations
  - Skipping re-rendering of components
  - Preventing an Effect from firing too often
  - Memoizing a dependency of another Hook
  - Memoizing a function
- Troubleshooting
  - My useMemo call is supposed to return an object, but returns undefined
  - Every time my component renders, the calculation in useMemo re-runs
- Memoization

## Usage

- This is used to memoize (cache) the result of an expensive calculation so React doesn't recalculate it on every render.
- This type of caching is called memoization.
- You should only rely on useMemo as a performance optimization.
- If your code doesn’t work without it, find the underlying problem and fix it first. Then you may add useMemo to improve performance.
- useMemo won’t make the first render faster. It only helps you skip unnecessary work on updates.
- Memoization lets your component re-render only when dependencies are modified.
- Also, not all memoization is effective: a single value that’s "always new" is enough to break memoization for an entire component.
- Even if you use React.memo(), useMemo(), etc., memoization can become useless if you pass one prop whose value changes every render.

1. A calculation function that takes no arguments, like () =>, and returns what you wanted to calculate.
2. A list of dependencies including every value within your component that’s used inside your calculation.

## Real-world Scenario w/ E-Commerce Application

- A great real-world ecommerce scenario for useMemo() is when you need to optimize **product filtering, sorting, or price calculations** so they don’t re-run unnecessarily every time the component re-renders.

Any state change inside the component like toggling a modal, updating a cart badge, or even a parent component re-rendering - will cause this component to re-render.

1. Without useMemo: Every render recreates the filtered + sorted list, even if products or filters haven’t changed.

2. With useMemo: The expensive filtering or sorting only runs when products, sortOrder, or category change.

## Troubleshooting

1. My useMemo call is supposed to return an object, but returns undefined.
2. Every time my component renders, the calculation in useMemo re-runs
