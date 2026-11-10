## Higher Order Component

- It is an advanced pattern in React used for reusing component logic. It is not a feature built directly into the React API, but rather a functional programming pattern. Concretely, an HOC is a function that takes a component as an argument and returns a new, enhanced component

Advantages

- Code resuability - Avoids DRY principle
- Separation of concerns - HOCs help separate reusable technical logic (such as data fetching, authentication, and permissions) from presentation logic, allowing components to focus on their individual responsibilities.
- Highly flexible

Disadvantages

- Prop name collision
- Wrapper hell - Nesting multiple HOCs together leaves you with a deeply nested, hard-to-debug React tree structure.
- Impicit props - It becomes tough to trace where a component is suddenly getting a specific prop from.

Note: Modern Alternative to HOCs is that – Custom Hooks

Custom hooks: Custom hooks share stateful logic between function components without adding wrapper components to the tree and are usually the simpler option for new code.

Render props: A pattern where a component uses a function as a prop to determine what to render.
