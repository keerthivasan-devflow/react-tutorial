## React.forwardRef()

forwardRef is a React utility function that allows a parent component to pass a reference (ref) down to a DOM node inside a child component. By default, React functional components cannot receive a ref prop because refs are not treated like regular props. forwardRef bypasses this limitation.

- forwardRef() allows the child component to receive the parent's ref and attach it to a DOM element.

Note: If you are using React 19 or newer, forwardRef has been deprecated. Because ref can now be passed as a standard prop in functional components.

## When should you use forwardRef()?

1. Focus management: Parent wants to focus an input inside a child component.
2. Scrolling: Parent wants to scroll to a particular element inside a child component.
3. Text selection: Parent wants to select text inside an input or textarea.
4. DOM measurements: Parent wants to access the dimensions of an element inside a child component.
5. Third-party integrations: Parent needs to provide a DOM element to an external library.

## Why do we need to prefer useRef() vs document.getElementById()

1. No need to depend on element IDs
2. Avoids conflicts when using multiple component instances - This creates duplicate IDs in the document. getElementById() returns the first matching element, so clicking the second component's button might focus the first component's input instead.
3. Works naturally with React's component structure

## Do we need to compare virtual DOM and actual DOM while using useRef()?

1. React did not re-render the component.
2. React did not compare the Virtual DOM.
3. JavaScript directly modified the Real DOM.

React's Virtual DOM does not prevent direct access to the Real DOM. We prefer useRef() because it provides a React-friendly way to access specific DOM elements without manually searching the document.
