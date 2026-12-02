## Why Synthetic Event?

1. Native Event — comes directly from the browser. This is the raw event object that the browser itself creates when an event occurs.

2. Synthetic Event — React wraps it in its own object called SyntheticEvent. This wrapper makes sure the event behaves the same way in all browsers (or cross-browser consistency).

3. That object is automatically passed as the first argument to your event handler function when an event occurs.

4. Event Pooling (React 16 and earlier) — When an event occurs, React reuses the same event object for subsequent events of the same type. This reduces memory allocation and improves performance. After an event handler completed, React clears the event object's properties and reused it for subsequent events. This optimization was removed in React 17.

5. Additional Properties — Synthetic events may include additional properties or methods that are not available in native browser events. These additional features enhance the capabilities of event handling in React.

```js
function example() {
  function clickhandler(event) {
    setTimeout(() => {
      console.log(event.target);
    }, 1000);
  }

  return <button onClick={clickhandler}>Alert</button>;
}

// 1. User clicks the button.
// 2. React creates a SyntheticEvent object.
// 3. handleClick() executes.
// 4. setTimeout() schedules a callback for later.
// 5. The event handler finishes executing.
// 6. React clears the SyntheticEvent object's properties.
// 7. After one second, the callback executes.
// 8. event.target is null because React already cleared it.
// This created confusion for developers so they had to use event.persist() to prevent react from clearing the event object.
```

## Why React removed Event Pooling

1. Minimal performance benefits — Modern javaScript engines handle object creation and garbage collection efficiently. Event pooling mechanism did not provide enough performance improvement to justify the complexity.

2. Developer experience — They have to understand event pooling and remember to call event.persist() when accessing events asynchronously.
