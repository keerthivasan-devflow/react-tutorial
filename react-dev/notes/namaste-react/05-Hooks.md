## PART - 1

- Cleaning up the project files or folders
- Folder structure
- Named (or) Default / Imports (or) Exports

## PART - 2

## HOOKS CONCEPT

React Features

- Declarative
- Component architecture
- Faster (or) Efficient DOM Manipulation
- Diffing Algorithm
- Virtual DOM (Object Representation of JSX)
- Reconciliation
- Hooks - just a normal JS function. They are super-powerful functions in React.

**What is Reconciliation? (React Fiber) - Virtual DOM - What is Diffing Algorithm?**
Reconciliation, diffing algorithm, and React Fiber are all tightly linked parts of React’s rendering engine. In short: reconciliation is the process of figuring out what changed, the diffing algorithm is the method React uses to compare trees efficiently, and Fiber is the internal architecture that powers reconciliation with scheduling and prioritization. -

- Incremental Rendering - Concurrency - Prioritization of updates

## React Fiber

Introduced in React 16 as a complete rewrite of the reconciliation engine. Before React Fiber, React used a different algorithm (referred to as "React Stack Reconciliation")

- A fiber is a JavaScript object representing a unit of work (a component, DOM node, etc.).
- Interruptible rendering → React can pause work mid-way and let the browser handle urgent tasks (like user input).
- Prioritized updates → User interactions get higher priority than background rendering.
- Time slicing → Large updates are split into small chunks across frames, preventing UI “jank.”
- Foundation for Concurrent Mode, Suspense, and modern features like startTransition

- Source - https://github.com/acdlite/react-fiber-architecture