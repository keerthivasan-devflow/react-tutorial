// Example 2: DOM node stored in a ref
import { useRef, useEffect } from "react";

const InputFocusExample = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    // React sets inputRef.current to the <input> DOM node
    inputRef.current.focus();
  }, []);

  return (
    <input
      type="text"
      className="p-1 w-64 border border-gray-500"
      placeholder="Enter your name"
      ref={inputRef}
    />
  );
};

export default InputFocusExample;
