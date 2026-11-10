## useState(state, setState)

- Usage
  - Adding state to a component
  - Updating state based on the previous state
  - Updating objects and arrays in state
  - Avoiding recreating the initial state
  - Resetting state with a key
  - Storing information from previous renders

## Important Note – Updating Objects and Arrays

When managing objects or arrays in state, avoid modifying the existing state directly (mutation). Instead, create a new object or array and pass it to the state setter. For arrays or objects, use the spread operator to create a new object or array while preserving the existing properties or elements.

## Updating state based on the previous state

```js
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
```

However, after one click, count will only be 1 rather than 5!
This is because calling the set function does not update the count state variable in the already running code.

To solve this problem, you can pass an updater function to setCount. If you pass a function to a setter function, it will be treated as an updater function. It must be pure, should take the pending state as its only argument, and should return the next state.

Functional updates are useful when multiple state updates happen within the same event handler and each update depends on the result of the previous update.

Here, count => count + 1 is your updater function. It takes the pending state and calculates the next state from it. React puts your updater functions in a queue. Then, during the next render, it will call them in the same order:

- count => count + 1 will receive 0 as the pending state and return 1 as the next state.
- count => count + 1 will receive 1 as the pending state and return 2 as the next state.
- count => count + 1 will receive 2 as the pending state and return 3 as the next state.
- count => count + 1 will receive 3 as the pending state and return 4 as the next state.
- count => count + 1 will receive 4 as the pending state and return 5 as the next state.

There are no other queued updates, so React will store 5 as the current state in the end.
However, if you do multiple updates within the same event, updaters can be helpful.

## Avoiding recreating the initial state

If you pass a function as initialState, it will be treated as an initializer function. It should be pure, should take no arguments, and should return a value of any type. React will call your initializer function when initializing the component, and store its return value as the initial state.

## Keeping the Initializer Function Outside the Component

- However, keeping the initializer function outside the component is generally a good practice when it doesn't depend on component-specific values like props or state.

Advantages

- The function is created only once when the module is evaluated, not on every component render.
- Keeps the component cleaner.
- Useful when the initialization logic is independent of component props and state.
- Can be reused by multiple components.

## Lazy Initialization

- `useState(() => initialCount())`. This is called lazy initialization.
- React calls the initializer function to calculate the initial state.
- React doesn't call it again during subsequent renders.
- Subsequent renders reuse the existing state.

- useState(() => initialCounterState) stores a function as state whereas useState(() => initialCounterState()) stores the function's returned value as state.

- useState(initialCounterState) - When you already have a separate initializer function, passing its reference directly is simpler and avoids an unnecessary wrapper function. However, use the arrow function useState(() => initialCounterState()) when you need additional initialization logic.

## Resetting state with a key

- key is not just for rendering lists. It also controls component identity.
- When the key changes, React treats the component as a new component and resets its local state.
- Example:
  - Imagine an application where an admin can view and edit different users' profiles.
  - When the admin switches from one user to another, the form should reset instead of displaying the previous user's input.

- In React, changing the key of a component tells React to treat it as a completely new component.
  As a result, React:
  1. Unmounts the previous component.
  2. Destroys its existing state.
  3. Mounts a new instance of the component.
  4. Initializes its state again.

## Troubleshooting

1. I've updated the state, but logging gives me the old value - Never modify state directly — It prevents re-renders, and leaves the state out of sync with the latest value.
2. I've updated the state, but the screen doesn’t update
3. I'm getting an error: "Too many re-renders"
4. My initializer or updater function runs twice
5. I'm trying to set state to a function, but it gets called instead

## I'm getting an error: "Too many re-renders"

```html
<button onClick="{handleClick()}">Click me</button>

Correct: passes down the event handler
<button onClick="{handleClick}">Click me</button>

Correct: passes down an inline function
<button onClick="{(e) => handleClick(e)}">Click me</button>
```

## I'm trying to set state to a function, but it gets called instead

Because you’re passing a function, React assumes that someFunction is an initializer function, and that someOtherFunction is an updater function, so it tries to call them and store the result. To actually store a function, you have to put () => before them in both cases. Then React will store the functions you pass.
