## useRef(initialValue)

- Usage
  - Referencing a value with a ref
  - Manipulating the DOM with a ref
  - Avoiding recreating the ref contents
- Troubleshooting
  - I can’t get a ref to a custom component
    - If you pass a ref to your own component — "TypeError: cannot read properties of null"

## useRef(initialValue)

initialValue: The value you want the ref object’s current property to be initially. It can be a value of any type. This argument is ignored after the initial render.

- useRef returns an object with a single property. [i.e. current property]
- If you pass the ref object to React as a ref attribute to a JSX node, React will set current property to the corresponding DOM node.
- On the next renders, useRef will return the same object. see example of `CounterRef.js` — A ref can hold updated data without updating the UI. But whenever a re-render happens for another reason, React can read that updated ref value and display it.
- Changing a ref does not trigger a re-render. This means refs are perfect for storing information that doesn’t affect the visual output of your component. For example, if you need to store an interval ID and retrieve it later, you can put it in a ref.
- To update the value inside the ref, you need to manually change its current property directly.

## By using a ref — Remember these points

- You can store information between re-renders (unlike regular variables, which reset on every render).
- Changing it does not trigger a re-render (unlike state variables, which trigger a re-render).
- The information is local to each copy of your component (unlike the variables outside, which are shared).

Note: Variables declared outside a component are shared across component instances within the same module whereas variables declared inside a component are independent for each component instance. useRef creates a separate persistent ref for each component instance.
useState creates separate state for each component instance and triggers re-rendering when updated.

## Why logic goes inside useEffect

- Effect phase: After commit phase, React runs your effect callbacks. This is the designated and safe place for side effects like subscriptions, timers, or DOM manipulation. So, if your logic involves:
  - Setting up a timer
  - Accessing or mutating the DOM
  - Subscribing or unsubscribing to external resources (like sockets, APIs)
  - Storing values in a ref

## Rule of Thumb

- Initialize ref.current in render logic. However do not mutate or read ref.current in render logic but always safe place to mutate refs inside lifecycle hooks such as useEffect, useLayoutEffect or event handlers.
