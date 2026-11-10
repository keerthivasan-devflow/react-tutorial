import React, { useImperativeHandle, useRef, useState } from "react";

const Input = React.forwardRef(({ value, changeEvent }, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => {
    return {
      focusInput() {
        inputRef.current.focus();
      },
    };
  });

  return (
    <input
      type="text"
      className="border w-100 px-3"
      value={value}
      onChange={changeEvent}
      // ref={ref}
      ref={inputRef}
    />
  );
});

const InputFocusImperative = () => {
  const [text, setText] = useState("");
  const [lists, setLists] = useState([]);
  const inputRef = useRef(null);

  console.log("Test Component Ref - ", inputRef);

  const ChangeHandler = (e) => {
    setText(e.target.value);
  };

  const AddItemHandler = (e) => {
    setLists((prev) => [...prev, text]);
    setText("");
    // inputRef.current.focus()
    inputRef.current.focus();
  };

  return (
    <div className="m-10">
      <h1>Test Component</h1>
      <Input value={text} changeEvent={ChangeHandler} ref={inputRef} />
      <button
        type="button"
        className="border p-3 w-100"
        onClick={AddItemHandler}
      >
        Add
      </button>
      {lists.length === 0 ? (
        <p>No items added yet</p>
      ) : (
        <ul>
          {lists.map((list, index) => (
            <li key={index}>{list}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InputFocusImperative;
