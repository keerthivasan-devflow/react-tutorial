## Adapted based on props with Typescript

```js
const Box = styled.div<{
  $primary?: boolean;
  $danger?: boolean;
  $success?: boolean;
}>`
  background: ${({ $primary, $danger, $success }) => {
    if ($primary) return "#BF4F74";
    if ($danger) return "red";
    if ($success) return "green";
    return "white";
  }};
  color: white;
  padding: 1em;
  border-radius: 5px;
`;
```
