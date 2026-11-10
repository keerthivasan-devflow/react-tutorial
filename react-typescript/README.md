## References

1. Typescript + React Cheatsheet - https://react-typescript-cheatsheet.netlify.app/docs/basic/setup
2. Typescript + Parcel Setup - https://femincan.dev/how-to-setup-react-app-with-parcel-and-typescript

## Table of contents

1. Primitive Datatypes - string | number | boolean
2. Non-Primitive Datatypes - arrays | objects
3. Advanced Types - String Literal Types | children - either string or HTML Element or Component
4. Optional Props
5. Event Props
6. CSS Property Props
7. Component As Props

## Hooks Concepts

1. useState()
2. useReducer()
3. useRef()
4. useContext()

## Read More

import PropTypes from "prop-types";

Greet.propTypes = {
status: PropTypes.oneOf(["loading", "success", "error"]).isRequired,
};
