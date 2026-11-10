## Redux

- A JS library for predictable and maintainable global state management.
- Predictable - Centralized - Debuggable - Flexible

## Redux Code Flow

- Action → Reducers → Store → UI
- UI (Component) → dispatch(action) → reducer(state, action) → new state → store updates → UI re-renders

## 1. Store

- **The whole state of your application will be stored in a single plain javascript object tree within a single store.**
- The store provides a method called subscribe.
- When you call store.subscribe(listener), you register a listener function that will run every time the state changes.
- This ensures that whenever an action is dispatched and the reducer produces a new state, your subscribed components are notified.

## 2. Actions

- **The only way to change the state of your application is to emit an action.**
- Actions are plain JavaScript objects.
- Every action must have a type property, which is a string constant indicating what kind of action needs to be performed.
- Actions can also include additional fields such as payload or metadata to carry extra information needed for the update.
- An action creator is simply a function that returns an action object.

## 3. Reducers

- **To specify how the state is transformed by actions, you write pure reducers.**
- The reducers are pure functions that take the current state and an action, then return a new state based on the action type.

Finally, Whenever the store’s state is updated, all parts of the application that are subscribed to the store are automatically notified, ensuring the UI reflects the latest state.

## Redux Core Concepts

- The state of the application will be centralized and managed entirely by Redux-Store.
- Components cannot mutate the state directly; instead, they must request changes by dispatching actions.
- Once the action is dispatched - Reducers will handles the action and updates the current state.
- Then the value will be passed onto the app since the app is always subscribed to the store. (Application (usually components) are listening for changes in the store’s state.)

## Two ways to pass value as a payload

1. Dynamic values (like user input or different quantities), define mapDispatchToProps to accept arguments.

2. Fixed action (always buy 2 mobiles), hardcode it in mapDispatchToProps and don’t pass arguments in the component.

Redux = manages the state - createStore
React-Redux = connects that state to React - Provider | Selector | Dispatch | connect