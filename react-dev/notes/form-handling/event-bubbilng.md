## Event Bubbling

Event bubbling is a process in which an event triggered on a child element propagates (moves) upward through its parent elements, all the way to the document. The `stopPropagation()` to prevent an event from propagating to its parent elements.

```html
<!-- Example 1: Event Listener -->
<button
  id="btn"
  onclick="alert('Clicked!')"
  onmouseover="alert('Mouse over!')"
  ondblclick="alert('Double clicked!')"
>
  Hover or Click Me
</button>

<!-- Example 2: Inline attribute -->
<button
  id="btn"
  onclick="alert('First inline!')"
  onclick="alert('Second inline!')"
>
  Click Me
</button>
```

```html
<!-- Example 3: Inline-Property -->

<button id="btn">Click Me</button>

<script>
  const btn = document.getElementById("btn");

  btn.onclick = function () {
    alert("First property!");
  };

  btn.onclick = function () {
    alert("Second property!");
  };
</script>
```
