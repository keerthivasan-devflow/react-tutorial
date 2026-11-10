## Presentational (or) View (or) Dumb Component - Pure Components

These are the components whose primary responsibility is to present the data on the UI. They take in the data from the container components. These components are stateless unless they need their own state for rendering the UI. They do not alter the data that they receive. These components are easily made reusable, as they simply display data without altering this data.

## Container (or) Smart Component - Impure Components

This is responsible for managing the state and data logic of the application. They interact with the Redux store or other data sources, fetch data, handle user interactions, and manage the application state.

1. Separation of concerns
2. Code refactoring
3. Loosely coupled components

## Controlled vs Uncontrolled Components

- A controlled component is whether you're managing the values withing your elements.
  - Instant validations of input
  - Enforce Formats
  - Single source of truth - there is only one place responsible for maintaining and managing a particular piece of data.
  - Gives you more flexibility when using input values
- An uncontrolled component is whether you're letting the browser handle it with its default behaviour.

- Controlled and uncontrolled are the two ways to handle form inputs in React. However, the underlying concept is not limited to form elements. It is about where the data (state) is managed and who controls its updates.

- uncontrolled components are a simpler choice when you only need to retrieve an input's value occasionally, rather than continuously managing that value using React state.

- Controlled Component = value + onChange + state
- Controlled Component (read-only behavior) = value + state or value + readOnly

- Uncontrolled Component - No value + onChange + ref
- Uncontrolled Component - defaultValue + onChange + ref

Note: File inputs are always uncontrolled because their values can only be set by the user through the browser's file picker, not programmatically through state. That would be a serious security and privacy issue because you cannot programmatically select an arbitrary file from the user's computer.