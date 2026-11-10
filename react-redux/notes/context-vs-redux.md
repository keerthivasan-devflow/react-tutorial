## Core Distinctions Of useContext() vs Redux Library

## useContext

1. Built into React, no extra dependencies.
2. Best for lightweight global state (themes, auth, user preferences).
3. All consumers re-render when the context value changes (can cause performance issues if the value is large or frequently updated).
4. No built-in middleware or devtools.

## Redux

1. External library (usually via Redux Toolkit).
2. Designed for complex, frequently changing state across large apps.
3. Components subscribe to specific slices of state, avoiding unnecessary re-renders.
4. Provides middleware (Thunk, Saga), DevTools, and predictable state transitions.
5. Encourages strict unidirectional data flow and centralized state.
