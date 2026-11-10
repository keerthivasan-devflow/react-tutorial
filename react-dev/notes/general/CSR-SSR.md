## What Is Rendering in React?

Rendering in React refers to the process of converting React components into HTML elements that can be displayed in the browser. This process involves creating a virtual representation of the UI, known as the Virtual DOM, to determine what changes need to be made to the actual DOM efficiently. How and most importantly, where this process happens - that can have a significant impact on user experiences, site performances and SEO. This process has three steps:

[ Step 1: Trigger ] → [ Step 2: Render ] → [ Step 3: Commit ]
(Guest places order) → (Chef prepares food) → (Waiter serves table)

1. Triggering a render (delivering the guest’s order to the kitchen)
2. Rendering the component (preparing the order in the kitchen)
3. Committing to the DOM (placing the order on the table)

Step 1: Trigger a render but there are two reasons for a component to render:

- It's the component's initial render.
  - When your app starts, you need to trigger the initial render but it’s done by calling createRoot with the target DOM node, and then calling its render method with your component
- The component's state has been updated. Re-rendering can happen not only when state changes, but also when:
  - Its parent component re-renders.
  - Its consumed context value changes.

Step 2: The Render Phase - During this phase, React calls your component functions to figure out what the UI should look like.

- How it works: React executes your component function from top to bottom. The JSX returned by your function is converted into an in-memory tree of JavaScript objects (often referred to as the Virtual DOM) and figures out what needs to change.

- Reconciliation: If it's a re-render, React runs a diffing algorithm (reconciliation) to compare the new virtual tree with the previous tree. It calculates exactly what attributes or elements have changed.

- Crucial Rule: The Render phase must be a pure calculation or no side effects. It should never modify the DOM, change variables outside its scope, or make API calls. This is because in modern React (Concurrent Mode), React may pause, throw away, or recalculate this work before committing it to the screen. [Note: React is responsible for modifying the DOM, but it does that during the commit phase, not during the render phase but does not violate render purity → They are two separate phases.]

Scenario:

- Call the component multiple times. (Prepare the dish)
- Pause rendering. (Check the taste and decide that something needs to be changed)
- Discard an unfinished render and restart rendering. (Discard the preparation and start again)

Note: Only one final dish reaches the customer, even though the chef may have attempted preparation multiple times.

Example: If an API call is placed directly inside a component function, it executes every time React calls that component (e.g., during the initial render and subsequent re-renders triggered by state updates). This can result in multiple unnecessary API requests. To avoid this, place the API call inside useEffect() with an empty dependency array ([]). This ensures the effect runs after the initial commit rather than on every re-render.

Step 3: Commit Phase - React applies those changes to the actual DOM - Then Browser can paint the updated UI.

- Synchronous Effect → Hooks like useLayoutEffect() run immediately after the DOM is modified but before the browser paints.
- Asynchronous Effect → useEffect() hook run slightly after the paint is complete so that they do not block the user interface.

## Build Process

- source code - dev and build - deploy it on server - browser (receive responses)

## Client Side Rendering (Browser)

- Browser receives a blank HTML shell `<div id="root"></div>,` downloads javaScript, executes it, and then renders the UI.

- First Contentful Paint
- Time To Interact
- SEO Performance Issues
- Code maintainability

## Server Side Rendering (Server)

- React components are converted into HTML, and sends a fully rendered page to the browser.
- The browser then "hydrates" it — attaching event listeners and making it interactive.

- SEO Friendly
- Good FCP and TTI

---

- Slow Time To First Byte (TTFB)
- Server Cost

## Hydration in React 19 (Latest Improvements)

Hydration in React is the process where React takes server-rendered HTML and attaches its JavaScript logic like event listeners, state, hooks to make the page interactive, without re-rendering everything from scratch. It's the critical step that bridges server-side rendering with client-side interactivity.

1. Selective Hydration: Only visible or critical components hydrate first.
2. Progressive Hydration: Less important parts hydrate later to reduce main-thread load.
3. Streaming SSR: Server sends chunks of HTML progressively, hydrated as they arrive.
4. Server Components: Some parts of the UI don’t need hydration at all (no client JS)

## Causes of Hydration Mismatches

- **Non-deterministic rendering**
  - Using random values (`Math.random()`) or unique IDs (`Date.now()`) during render.
  - Example: Server renders `<div id="123">`, client renders `<div id="456">`.

- **Time-dependent values**
  - Rendering current time/date on the server vs client.
  - Example: Server sends `12:00 PM`, but by the time hydration runs, client shows `12:01 PM`.

- **Conditional rendering based on environment**
  - Code that checks `window`, `navigator`, or screen size during render.
  - Server doesn’t have these values, so it renders differently.

- **Async data fetching mismatches**
  - If server fetches incomplete data or client fetches updated data before hydration.

- **User-specific content**
  - Personalized data (cookies, auth state) may differ between server and client.

---

## Best Practices to Avoid Mismatches

- Use **stable IDs** (e.g., UUID generated at build time, not per render).
- Avoid rendering **time-sensitive values** directly; fetch them after hydration.
- Keep **environment-specific logic** inside `useEffect` (runs only on client).
- Ensure **consistent data fetching** between server and client.
- Use libraries like **React 18’s `useId`** which guarantees consistent IDs across server and client.
