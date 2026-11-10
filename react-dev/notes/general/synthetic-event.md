## What is Synthetic Event in react?

1. Native Event → comes directly from the browser. (This is the raw event object that the browser itself creates when something happens like typing in an input, clicking a button).

2. Synthetic Event → React wraps it in its own object called SyntheticEvent. This wrapper makes sure the event behaves the same way in all browsers. React wraps this native event in a SyntheticEvent for cross-browser consistency.

3. Cross-browser consistency → means your code works the same way no matter which browser your users are on.

4. That object is automatically passed as the first argument to your handler function

Note: In React (and in plain JavaScript DOM), when you attach an event handler like onSubmit={handleSubmit}, React automatically calls your function when the event occurs.

When React calls your function, it injects the event object as the first argument.

In React, synthetic events are a way to handle browser events in a cross-browser compatible manner. They are called "synthetic" because React abstracts away the differences between native browser events and provides a consistent interface for event handling across different browsers.
When you attach an event handler to a React component, such as an onClick or onChange handler, react internally uses synthetic events to handle that event. These synthetic events wrap the native browser events and provide additional features and optimizations.
The key features of synthetic events in React include:

1. Cross-browser Compatibility: Synthetic events ensure that event handling behaves consistently across different browsers, abstracting away browser-specific quirks and inconsistencies.
2. Event Pooling: React reuses event objects to improve performance. When an event is triggered, React reuses the same event object for subsequent events of the same type. This reduces memory allocation and improves performance.
3. Normalization: Synthetic events are normalized to provide a consistent interface regardless of the browser. This means that properties and methods of the event object are consistent across different browsers, simplifying event handling logic.
4. Additional Properties: Synthetic events may include additional properties or methods that are not available in native browser events. These additional features enhance the capabilities of event handling in React.
   Overall, synthetic events in React provide a convenient and efficient way to handle browser events while ensuring cross-browser compatibility and consistent behavior across different environments.

## Event Properties

1. **type** → The type of event (e.g., `"click"`, `"change"`, `"submit"`).
2. **target** → The element that triggered the event (like the `<input>` or `<button>`).
3. **currentTarget** → The element the event handler is attached to.
4. **bubbles** → Boolean, whether the event bubbles up the DOM tree.
5. **cancelable** → Boolean, whether the event can be canceled.
6. **defaultPrevented** → Boolean, true if `preventDefault()` was called.
7. **nativeEvent** → The underlying browser event object.
8. **timeStamp** → When the event was created.

## Event Methods

9. **preventDefault()** → Stops the default browser behavior (e.g., prevent form submission).
10. **stopPropagation()** → Stops the event from bubbling up to parent elements.
11. **persist()** → Removes the event from React’s event pool, so you can use it asynchronously (like inside `setTimeout`).

## Most-Widely Used Event Handlers in React Application

1. onClick | onDoubleClick
2. onMouseDown | onMouseLeave
3. onMouseEnter | onMouseLeave
4. onChange | onInput
5. onFocus | onBlur
6. onKeyUp | onKeyDown
7. onSubmit - By default page will get refreshed, so use e.preventDefault()
