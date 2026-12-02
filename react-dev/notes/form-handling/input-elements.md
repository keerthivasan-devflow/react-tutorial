## You provided a "value" prop to a form field without an "onChange" handler

_You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`_

- The input becomes read-only. You cannot type or modify its value.
- If the input should be editable, provide an "onChange" handler.
- How it works
  1. Initially, name contains "Virat Kohli".
  2. React renders the input with that value.
  3. When the user types something, onChange executes.
  4. setState() updates the state.
  5. React re-renders the input with the updated value.

This is called a controlled component.

## "value" prop is changed to "defaultValue" prop

_A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component._

- If you don't need React to control the input value, use "defaultValue". The user can modify the input now.
- This is called uncontrolled component.