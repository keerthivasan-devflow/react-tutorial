import { useState, useTransition } from "react";

const TransitionHook = () => {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleQuery = (e) => {
    let value = e.target.value;
    setQuery(value);

    let items = [];
    for (let i = 0; i < 10000; i++) {
      items[i] = value;
    }
    // setList(items);
    startTransition(() => setList(items));
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-center m-10">
        useTransition() Hook Implementation
      </h1>
      <div className="flex justify-center mt-10">
        <input
          type="text"
          placeholder="Enter the value"
          className="w-64 border rounded-2xl border-gray-300 px-3"
          value={query}
          onChange={handleQuery}
        />
      </div>

      {isPending ? (
        "Loading..."
      ) : (
        <div className="m-3">
          {list.map((item, index) => (
            <button
              type="button"
              className="bg-blue-900 text-white font-bold px-3 m-3"
              key={index}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default TransitionHook;
