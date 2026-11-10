import { useDispatch, useSelector } from "react-redux";
import { orderBook } from "../slices/bookSlice";
import { useState } from "react";

const BookView = () => {
  const [quantity, setQuantity] = useState("");
  const { numberOfBooks, error } = useSelector((state) => state.book);
  const dispatch = useDispatch();
  return (
    <div>
      <h1> Book View Component - {error ? error : numberOfBooks}</h1>
      <input
        type="text"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={() => dispatch(orderBook(quantity))}>Order Book</button>
    </div>
  );
};

export default BookView;
