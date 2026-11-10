import { useState } from "react";

const numbers = [3, 1, 4, 2];

function sortAsc(arr) {
  return [...arr].sort((a, b) => a - b);
}

function sortDesc(arr) {
  return [...arr].sort((a, b) => b - a);
}

function Sorter() {
  const [sortFn, setSortFn] = useState(() => sortAsc);

  return (
    <div className="flex gap-2">
      <button
        className="border border-gray-500 px-3"
        onClick={() => setSortFn(() => sortAsc)}
      >
        Ascending
      </button>
      <button
        className="border border-gray-500 px-3"
        onClick={() => setSortFn(() => sortDesc)}
      >
        Descending
      </button>
      <p>{sortFn(numbers).join(", ")}</p>
    </div>
  );
}

export default Sorter;
