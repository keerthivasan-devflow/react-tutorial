import { useState } from "react";

const Todo = () => {
  let [arr, setArr] = useState([]);
  let [input, setInput] = useState("");
  let [editIndex, setEditIndex] = useState(null);

  let InputChangeHandler = (e) => setInput(e.target.value);

  let SubmitHandler = () => {
    if (input.length !== 0) setArr((prev) => [...prev, input]);
    setInput("");
  };

  let DeleteHandler = (i) => {
    setArr(arr.filter((_, index) => index !== i));
  };

  let EditHandler = (i) => {
    setEditIndex(i);
    setInput(arr[i]);
  };

  let UpdateHandler = () => {
    setArr(arr.map((el, idx) => (idx === editIndex ? input : el)));
    setInput("");
    setEditIndex(null);
  };

  return (
    <div className="border border-gray-500 p-4 w-125 text-center m-3">
      <h1 className="font-semibold text-xl m-2">Todo List</h1>

      <div className="flex w-96 mb-4">
        <input
          type="text"
          className="flex-1 border border-gray-500 px-3 py-1 rounded-md mr-2"
          placeholder="Enter your value"
          value={input}
          onChange={InputChangeHandler}
        />
        <button
          type="button"
          className="px-3 py-1 border border-gray-500 rounded-md bg-gray-100 hover:bg-gray-200"
          onClick={editIndex !== null ? UpdateHandler : SubmitHandler}
        >
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </div>

      <ul className="flex flex-col w-96">
        {arr.map((item, index) => (
          <li
            key={index}
            className={`flex items-center justify-between border border-gray-400 rounded-md p-2 my-2 ${
              editIndex === index ? "bg-yellow-100" : "bg-white"
            }`}
          >
            <span className="flex-1">{item}</span>
            <button
              className="mx-1 border border-blue-500 px-3 py-1 rounded-md text-blue-600 hover:bg-blue-100"
              type="button"
              onClick={() => EditHandler(index)}
            >
              Edit
            </button>
            <button
              className="mx-1 border border-red-500 px-3 py-1 rounded-md text-red-600 hover:bg-red-100"
              type="button"
              onClick={() => DeleteHandler(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
