## useReducer(reducer, initialState)

- Syntax: const [state, dispatch] = useReducer(reducer, initialState, initializerFunc);

- Avoiding recreating the initial state by passing an initializer function. If your initializer doesn’t need any information to compute the initial state, you may pass null as the second argument to useReducer().
- Pass an initializer function like useReducer(reducer, null, calc) but not useReducer(reducer, null, calc(username))

## Parameters and Return Values

- reducer: The reducer function that specifies how the state gets updated. It must be pure, should take the state and action as arguments, and should return the next state.
- useReducer returns an array with exactly two values — currentState, dispatch()
- currentState — The value of the state to be initially.
- dispatch — To update the state to a different value and trigger a re-render. You need to pass the action as the only argument to the dispatch function. By convention, an action is usually an object with a type property identifying it and, optionally, other properties with additional information.

## Points to Remember

- Define the initial state and reducer function outside of the component.
- Never mutate the state directly — Always return a new object or array using a spread operator when copying state objects to avoid losing track of fields.
- Reducers must be pure — It should strictly take input and return output but it should not cause any side effects such as calling an API or generating a random number or updating the DOM etc.
- The dispatch function has a stable identity, so you will often see it omitted from useEffect() dependencies, but including it will not cause the useEffect() to fire once again.
- dispatch() inside useEffect() is useful when an action needs to be triggered automatically after a component mounts.

## One Important Distinction

- dispatch() inside an event handler → updates state in response to user interaction.
- dispatch() inside useEffect() → updates state in response to an external event or synchronization requirement.

## Troubleshoot Points

- I've dispatched an action, but logging gives me the old state value.
- I've dispatched an action, but the screen doesn't update.
- A part of my reducer state becomes undefined after dispatching — Make sure that every case branch copies all of the existing fields when returning the new state.
- My entire reducer state becomes undefined after dispatching — If your state unexpectedly becomes undefined, you’re likely forgetting to return 'state' in one of the cases, or your action type doesn’t match any of the case statements.
- My reducer or initializer function runs twice.
