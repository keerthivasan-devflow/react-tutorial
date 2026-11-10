
import { useState } from "react";

const OptimizedTodo = () => {
  let [arr, setArr] = useState([]);
  let [input, setInput] = useState("");

  // Add new item
  let SubmitHandler = () => {
    const trimmed = input.trim();
    if (trimmed.length !== 0) {
      setArr((prev) => [
        ...prev,
        { id: Date.now(), text: trimmed, isEditing: false },
      ]);
      setInput("");
    }
  };

  // Delete item
  let DeleteHandler = (id) => {
    setArr(arr.filter((item) => item.id !== id));
  };

  // Toggle edit mode for a specific item
  let EditHandler = (id) => {
    setArr(
      arr.map((item) => (item.id === id ? { ...item, isEditing: true } : item)),
    );
  };

  // Update item text
  let UpdateHandler = (id, newText) => {
    const trimmed = newText.trim();
    if (trimmed.length !== 0) {
      setArr(
        arr.map((item) =>
          item.id === id ? { ...item, text: trimmed, isEditing: false } : item,
        ),
      );
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">OptimizedTodo Component</h1>

      {/* Add new item */}
      <div className="flex w-96 mb-4">
        <input
          type="text"
          className="flex-1 border border-gray-500 px-3 py-1 rounded-md mr-2"
          placeholder="Enter your value"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="button"
          className="px-3 py-1 border border-gray-500 rounded-md bg-gray-100 hover:bg-gray-200"
          onClick={SubmitHandler}
        >
          Submit
        </button>
      </div>

      {/* List items */}
      <ul className="flex flex-col w-96">
        {arr.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between border border-gray-400 rounded-md p-2 my-2"
          >
            {item.isEditing ? (
              <>
                <input
                  type="text"
                  defaultValue={item.text}
                  className="flex-1 border border-gray-500 px-2 py-1 rounded-md mr-2"
                  onBlur={(e) => UpdateHandler(item.id, e.target.value)}
                />
                <button
                  className="mx-1 border border-green-500 px-3 py-1 rounded-md text-green-600 hover:bg-green-100"
                  onClick={(e) =>
                    UpdateHandler(item.id, e.target.previousSibling.value)
                  }
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span className="flex-1">{item.text}</span>
                <button
                  className="mx-1 border border-blue-500 px-3 py-1 rounded-md text-blue-600 hover:bg-blue-100"
                  onClick={() => EditHandler(item.id)}
                >
                  Edit
                </button>
                <button
                  className="mx-1 border border-red-500 px-3 py-1 rounded-md text-red-600 hover:bg-red-100"
                  onClick={() => DeleteHandler(item.id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OptimizedTodo;
