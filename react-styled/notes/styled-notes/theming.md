## ThemeProvider Component

The ThemeProvider in styled‑components is used to supply a centralized theme object (colors, spacing, typography, etc.) to all styled components in your React tree, so you can maintain consistent design tokens and easily switch themes (e.g., light/dark mode) without prop‑drilling.

## Features Of ThemeProvider Component

1. Context Provider - ThemeProvider leverages React’s Context API to make a theme object available to every styled component.
2. Access via props.theme - Inside styled components, you can reference theme values using props.theme.
3. Consistency - Ensures uniform styling across components without manually passing props.
4. Dynamic Switching - Changing the theme object updates all components instantly (great for dark mode, accessibility themes, or brand customization)

## Drawbacks of ThemeProvider Component

Server Components - In React Server Components, ThemeProvider is a no‑op (since context isn’t supported), so CSS variables are recommended.

## Key Considerations of withTheme() along with Higher Order Component

1. Flexibility - HOCs like withTheme are useful if you want theme data available in non-styled components (e.g., logic-heavy components).
2. Debugging - Always set a displayName for HOCs so React DevTools shows WithTheme(Button) instead of just WithTheme.
3. Alternatives - Modern React often prefers useContext with a ThemeContext instead of HOCs, since hooks are more explicit and composable.
