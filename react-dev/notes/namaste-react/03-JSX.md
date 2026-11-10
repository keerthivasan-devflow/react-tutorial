## PART - 1

Add your custom scripts for "start", "build", and "test" inside the "scripts" section of the `package.json` file.
To start your local server, run the following command: `npm start` (or `npm run start`).

Note: `npm start` is a shorthand command that works only for "start" because it is a reserved keyword in NPM. However, it will not work for "build". Instead, you should execute `npm run build` to build the project.

## Part - 2

1. Are React elements and HTML elements the same?
2. What is the drawback of using React.createElement()?
3. `const Heading = <div>JSX Header Component</div>` → Is this again a HTML Element or React Element?

- Compilation Process - JSX is converted into React.createElement() calls _(Babel transpiles JSX into browser-compatible JavaScript)_, which produce React elements (virtual DOM objects). These React elements are used to efficiently update the real DOM in the browser _(The `render()` method then converts this React element into HTML)_.

## PART - 3

## JSX

- JSX is not a part of React; it is not HTML code written in JavaScript.
- JSX is fundamentally different; it is HTML-Like/XML-Like Syntax.
- JSX is developer-friendly.
- All JSX elements must be properly closed.
- Some attributes in JSX need to be written in camelCase.
- Ultimately, JSX should return a single root element.
- JSX is not understood by browsers, as they can only interpret ES6. In this case, Parcel will transpile the code using the Babel package into actual JavaScript before it reaches the JS engine.
- If there are multiple lines of JSX code, wrap them in parentheses so Babel can clearly identify where the JSX begins and ends.
- You can use curly braces within JSX to execute any JavaScript code.
- Whatever the data passed to curly braces that would be sanitized by JSX. This is how we prevent XSS.

## PART - 4

## React Component

1. What is a component?
2. What are the two types of components?
   - Functional Component → A regular JavaScript function (Recommended Approach)
   - Class Component → A component defined using ES6 class syntax (Legacy way of writing components)
3. React Instance vs React Element vs React Component
4. What is Component Composition? → Generally, Nested Components

Important Note: Always start the component name with a capital letter; otherwise, an error will be thrown.

## PART - 5

- Binding data into JSX
- Is there any difference between rendering a React component using <HeaderComponent /> versus calling it directly as {HeaderComponent()}
- `<HeaderComponent />`
  - React sees this as a component definition.
  - React.createElement(HeaderComponent, null);
  - React takes care of creating a React element.
  - Managing the component lifecycle (hooks, state, effects).
  - Handling reconciliation (virtual DOM diffing).
  - Ensuring updates happen correctly when props/state change.

- `{HeaderComponent()} (function call form)`
  - This is just a plain JavaScript function call.
  - It executes HeaderComponent immediately and returns whatever JSX/React element the function produces.
  - React does not treat it as a component:
    - No lifecycle methods.
    - No hooks (calling hooks outside React’s render cycle will throw errors).
    - No reconciliation — React just sees the returned element as static output.
