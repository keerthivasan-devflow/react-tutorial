## Props Drilling

Prop drilling is the process of passing data from a parent component to a deeply nested child component through intermediate components using props, even when those intermediate components don't need the data themselves.

**Prop drilling has the following challenges**

- Unnecessary passing of props through intermediate components.
- Reduced readability and maintainability - If you change the name of a prop or how data is passed, you may need to update multiple components throughout the component tree.
- It makes component to be tightly-coupled.
- It requires extra effort when refactoring the component tree - more difficult and time-consuming.

## Context API

- Context provides a way to pass data through component tree without having to pass props down manually at every level.
- React.createContext() allows you to create a context.
- Context.Provider is used to supply the value for the context.
- Context.Consumer is used to consume the value of a particular context.

## useContext() Usage

- useContext returns the context value for the calling component.
- If there is no such provider, then the returned value will be the default value you have passed to createContext for that context. The returned value is always up-to-date. React automatically re-renders components that read some context if it changes.

- To access the context value using useContext(), the component calling useContext() must be rendered within a Context.Provider, but this provider should be placed higher in the component tree before the component that calls useContext().

- useContext() always looks for the closest provider above the component that calls it. It searches upwards and does not consider providers in the component from which you’re calling useContext().

**Note: Re-rendering on value change: When the context value changes like the theme in this case, all child components that consume that context will re-render, starting from the provider. This re-render happens even if the components are wrapped with React.memo or other optimizations, because React does not memoize context values automatically.**

## Important Points To Remember

- useContext() only searches upwards in the tree. Providers declared inside the same component are ignored because hooks run before JSX is processed. Therefore, always wrap your component (or its parent) with the Provider outside the component.

- Passing data deeply into the tree
- Updating a value passed via context
- Updating an object via context
- Mutiple context

## Key Takeaways

1. Default context value
2. Missing value prop — consumers receive undefined, even if a default value was defined in createContext().
3. Isolating non-context components — Components that don’t consume context can be isolated or wrapped with React.memo to avoid unnecessary re-renders.

4. State-driven context updates: When a context value is tied to state, updating that state causes the parent component to re-render. As a result, all of its children — even those not consuming the context — will re-render unless memoization or other optimizations are applied.

## Applications

- Managing Theme - A user can switch the theme and the context provider will make the currently selected theme available to all its descendants.
- Managing Localization
- Authentication - You can provide information about the currently logged in user, jwt token, user role or permissions to all components via context.
- Manage routing - Most routing packages rely on the context API to hold information about the active route. Therefore, if you've ever used one of the front-end routing libraries, chances are high that it uses the context API under the hood.

- Multiple-Step Forms
- Shopping Cart
- User Roles or Permissions
- User Authentication
- Global Theme Provider
