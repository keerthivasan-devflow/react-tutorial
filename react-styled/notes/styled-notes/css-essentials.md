## Inline-CSS

- Use inline styles are applied directly to the style prop of an element. For simple, dynamic values tied to props/state.
- For complex styling like hover, media queries, theming, prefer styled-components or CSS Modules.
- Inline styles always take precedence over styles from external or internal CSS files when applied to the same element, because of how the CSS cascade works but if your external CSS uses `!important`, it can override inline styles also.

- Inline styles → strongest by default.
- External CSS → weaker unless boosted with !important.
- Always consider specificity + source order when mixing styles.
- !important overrides normal specificity rules. For example, .btn { color: green !important; } will beat inline styles.
- Universal selector (\*) and :where() have zero specificity.
- Combinators (>, +, ~) don’t affect specificity.

## Specificity is calculated based on the type of selector

- Inline styles → Highest priority (score: 1000).
- ID selectors (#id) → High priority (score: 100).
- Class, attribute, pseudo‑class selectors (.class, [attr], :hover) → Medium priority (score: 10).
- Element and pseudo‑element selectors (div, p, ::before) → Lowest priority (score: 1).

## Source Order Explained

- When two rules have equal specificity, the browser applies the one that appears last in the stylesheet.
- Equal specificity means both selectors have the same “weight” (e.g., two class selectors).

```css
.button {
  color: blue;
}
.button {
  color: red;
}
```

## Limitations of Plain CSS files

- When you import button.css into Button.jsx and card.css into Card.jsx, both files are added to the global stylesheet of the app.
- The .button class from button.css and the .button class from card.css both exist in the same global namespace.
- The browser applies the CSS cascade rules - whichever stylesheet is loaded later (or has higher specificity) will override the earlier.
- This happens because plain CSS files in React are not scoped to the component — they are global by default.
- Both stylesheets are injected globally.
- Important Note - Importing separate CSS files doesn’t make them local to the component — React just merges them into the global CSS pool.

## What CSS Modules Are

CSS Modules are a way to write CSS in React such that styles are automatically scoped to the component, preventing class name collisions and keeping styles maintainable. They work by transforming class names into unique identifiers at build time, so two components can safely use the same class name without interfering with each other.

- **Scoped CSS**: Each `.module.css` file generates unique class names (e.g., `button__abc123`) so styles apply only to the importing component.
- **Build-time transformation**: The bundler (like Webpack, Vite, or CRA) rewrites class names into hashed strings.
- **Plain CSS syntax**: You still write normal CSS — no new language to learn.
- **Isolation**: Prevents styles from leaking across components.

## Benefits of CSS Modules

- **No class name conflicts**: Multiple components can use `.card` or `.button` safely.
- **Cleaner structure**: Each component has its own `.module.css` file.
- **Predictable debugging**: Styles are tied directly to components.
- **Supports composition**: You can reuse and extend styles cleanly with `composes`.

## Support Composition

- CSS Modules allow you to reuse styles across files using the composes keyword. This is like inheritance for CSS classes

```css
/* 1. The .primary class automatically includes all rules from .base, plus its own. */
/* 2. This avoids duplication and keeps styles DRY (Don’t Repeat Yourself). */
/* 3. You can even compose from other files */
.base {
  padding: 10px;
  border-radius: 4px;
}

.primary {
  composes: base;
  background: blue;
  color: white;
}

.special {
  composes: base from "./Button.module.css";
  background: green;
}
```

## CSS Module Classes + Normal Classes

```jsx
import clsx from "clsx";
<Component className={`${styles.header} ${styles.container} main-block`}>
<Component className={clsx("container", "custom-class", styles.card, isActive && styles.active)}>
```
