import { useState, useEffect, useMemo } from "react";

function ProductList() {
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);

  // Note: User clicks a button elsewhere in the app that causes any state change in ProductList
  // like toggling a theme, opening a modal, or even a parent component re-rendering.
  // This leads to accidental re-renders and unnecessary side effects like duplicate API calls.
  const options = useMemo(
    () => ({ sort: sortOrder, page: page }),
    [sortOrder, page],
  );

  useEffect(() => {
    async function fetchData() {
      try {
        const query = `?sort=${options.sort}&page=${options.page}`;
        const response = await fetch(
          `https://fakestoreapi.com/products${query}`,
        );
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchData();
  }, [options]);

  return (
    <div>
      <div className="m-3">
        <button
          className="rounded border px-3 py-2 "
          onClick={() => setSortOrder("desc")}
        >
          Sort Desc
        </button>

        <button
          className="ml-2 rounded border px-3 py-2 "
          onClick={() => setPage((p) => p + 1)}
        >
          Next Page
        </button>
      </div>

      <ul className="space-y-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="rounded-md border border-gray-200 bg-gray-50 p-3 "
          >
            {product.title} -{" "}
            <span className="font-semibold">${product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
