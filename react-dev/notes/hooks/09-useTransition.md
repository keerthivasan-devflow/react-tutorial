## const [isPending, startTransition] = useTransition()

- useTransition() marks certain state updates as non-urgent. You should understand that useTransition() does not make expensive calculations faster. It changes the priority of rendering work.

1. Transition updates can’t be used to control text inputs. React does not support using transition updates to control text inputs.
2. The function you pass to startTransition must be synchronous. React immediately executes this function, marking all state updates that happen while it executes as transitions. If you try to perform more state updates later (for example, in a timeout), they won’t be marked as transitions.
3. A state update marked as a transition will be interrupted by other state updates. For example, if you update a chart component inside a transition, but then start typing into an input while the chart is in the middle of a re-render, React will restart the rendering work on the chart component after handling the input update.

Example: If you type while the chart is rendering, React interrupts the chart render, updates the input first, then restarts the chart render with the latest query.

## Automatic Batching in React 16

React groups multiple state updates together and performs a single re-render instead of re-rendering the component after every state update. This feature is called Automatic Batching.

## Automatic Batching in React 18 → Extended to Asynchronous Operations

Automatic batching groups multiple state updates into a single re-render, regardless of whether they occur inside an event handlers, setTimeout callbacks, Promise callbacks, or native event handlers.

## useTransition vs useDeferredValue

- useTransition(() => setState()) vs useDeferredValue(state)
- Return value differs between them

## Applications

1. E-commerce product filtering or search filters
2. Admin analytics dashboard → users may need data from last week to current week
