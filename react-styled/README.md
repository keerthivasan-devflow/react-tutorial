## Different Ways to Apply Styles in React

1. Inline Cascading Stylesheet (Inline CSS)
2. Internal Cascading Stylesheet (Internal CSS)
3. External Cascading Stylesheet (External CSS)
4. CSS Modules
5. Styled Components
6. Material UI

## CSS Modules

1. Cascase vs Specificity vs Source Order (In General For Cascading Stylesheet)
2. Combining normal classes with CSS Module classes
3. Adding multiple CSS Module classes - string concatenation vs array of strings vs object notation
4. Conditional class composition in react - `npm install classnames or clsx`
5. How to define global class or css in css modules

## Styled-Components Setup

1. Package Installation - `npm install styled-components`
2. VS Code Intellisence Support For Styled Components - `vscode-styled-components` - if neccessary

## Table of Contents - Styled-Components

1. Why styled components
2. Features of styled-components
3. Basics
   - Getting started using Tagged Template Literals → You can make use of alias also `styled("div")`
   - Extending styles
   - Styling any component
   - Adapted based on props
     - defaultValue props
     - Necessity of dollar sign before props - considered a good practice in styled-components
     - Polymorphic prop → `as`
   - Attaching Additional Props → attrs() constructor
     - attrs as an object
     - attrs as a function
     - Overriding attrs()
     - Props supplied via .attrs are optional
   - Coming From CSS
     - Define Styled Components outside of the render method (outside of the react component)
     - Pseudo-classes vs pseudo-elements
     - Double Ampersands

4. Advanced
   - ThemeProvider Component along with "theme" prop
   - createTheme()
   - createGlobalStyles - How to pass props to it
   - Style Objects
   - Existing CSS

## Styled Components Typescript

- Adapted based on props - How to add types of props

## Refer

- https://www.youtube.com/watch?v=-FZzPHSLauc
- https://www.youtube.com/watch?v=NMiEREulVLc
- https://www.youtube.com/watch?v=ikgS8ff4HYE
