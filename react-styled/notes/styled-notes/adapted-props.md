## Adapting based on props

- You can interpolate a function inside the template literal, and that function receives the component’s props. The return value of the function becomes the CSS value, so styles adapt dynamically based on props.
- If you use curly braces in an arrow function, you must include return.
- Also, every CSS property inside a styled-component must end with a semicolon; otherwise, the styles won’t be applied correctly.

## Why $ is used before props

- React normally forwards unknown props to the DOM, so if you wrote primary?: boolean, React would try to render <div primary="true">, which is invalid HTML.
- Styled-components automatically filters out transient props (those starting with $) so they don’t leak into the DOM.

## Key points

1. Multiple props → Just add them to the type object inside <{ … }> separated by semicolons.
2. Optional props → Use ?: so you don’t have to pass them every time.
3. Transient props → Prefix with $ so styled-components filters them out and they don’t leak into the DOM.

## Passes props and Adding attributes - attrs()

- `Static props` → styled‑components gives you a way to define default props (or) attributes once and then reuse them everywhere.

Example → Right now you’re repeating attrs({ type: "button" }) in SecondaryButton, but you can centralize it in the base component so all extensions inherit it.

- `Dynamic props` → Furthermore, you can also attach more dynamic props to a component. The .attrs() also takes functions, that receive the props that the component receives. The return value will be merged into the resulting props as well. `attrs((props) => ({}))`

- Notice that when wrapping styled components, .attrs are applied from the innermost styled component to the outermost styled component. Similar to CSS properties defined later in a stylesheet override previous declarations.

- Props supplied via .attrs are optional - Any prop that .attrs provides a value for is automatically made optional on the resulting component's type. You no longer need to pass props that attrs already defaults.

```js
  {
  children,
  props, // Receives the props passed to a specific component
  theme: {...}
  }
```

## defaultValue prop

- used on form elements like <input>, <textarea>, and <select> to set their initial value when the component first renders.
- How it differs from value
  - `value` → Makes the input a controlled component. The displayed value is always tied to React state, and you must update it via onChange
  - `defaultValue` → Makes the input uncontrolled. It sets the starting value, but after that, the DOM manages the input’s state internally. React won’t update it unless you re-render the component.
