## How do Styled Components work within a component?

1. When you create a `style.button` which creates a new react component called Button. Under the hood, styled-components generates a unique CSS class with those styles and attaches it to a `button` element. Now Button is a react component like any other component that renders button with unique styles on it.

2. Each styled component gets a unique class name (like .sc-abc456). The styles are injected into a style tag in the document head. This ensures styles are scoped to that component — no global collisions.

3. Styled components can use props to change styles dynamically.
4. Extending styled-components.
5. You can create a styled-component inside or outside of the react components - "but recommended is outside the react component".

## Render Flow - When React renders a styled component

- Styled-components checks if the CSS rules for that component are already injected into the `style` tag in the document head.
- If not, it generates a unique class name and injects the rules. Then the component renders with that class name.
- On subsequent renders, styled-components reuses the same class name and does not re-inject identical CSS.
- Styled-components memoizes injected styles. If the CSS for a component is already in the DOM, it won’t inject again.
- Only new variations (due to props or overrides) cause new class names and new CSS rules.
- This avoids bloat and ensures performance.

## Double Ampersands Usage

&& a double ampersand alone has a special behavior called a "precedence boost"; this can be useful if you are dealing with a mixed styled-components and vanilla CSS environment where there might be conflicting styles:

## Source Order Specificity

Browsers follow the cascade: when two rules have the same specificity, the one that appears later in the document wins.

1. Your existing CSS might be loaded via `<link rel="stylesheet" href="styles.css">` in the `<head>`.
2. styled-components injects its styles dynamically by adding a `<style>` tag at the end of `<head>`.
3. However, if your existing stylesheet is loaded after styled-components injects its `<style> `tag, then those later rules will have higher source-order precedence.

## Key Takeaway

1. styled-components doesn’t magically “win” against all CSS.
2. It follows normal cascade rules: specificity first, then source order.
3. If you mix styled-components with existing CSS, be mindful of load order and selector specificity.
