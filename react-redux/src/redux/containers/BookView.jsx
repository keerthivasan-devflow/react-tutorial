import { useState } from "react";
import { connect, useDispatch } from "react-redux";
import { checkAndBuyBook } from "../actions/buyBook.js";

const BookView = ({ totalBooks, msg, buyBook }) => {
  const [bookQuantity, setBookQuantity] = useState();

  return (
    <div className="border-2 p-3 w-[300px] flex flex-col gap-2 text-center">
      <p className="font-semibold">
        Number of available books - {totalBooks === 0 ? msg : totalBooks}
      </p>
      <input
        type="text"
        className="border border-gray-300 p-1 w-64"
        value={bookQuantity}
        onChange={(e) => {
          setBookQuantity(e.target.value);
        }}
      />
      <button
        className="bg-blue-500 text-white font-semibold  px-4 py-2"
        onClick={() => {
          buyBook(bookQuantity);
          setBookQuantity("");
        }}
      >
        Buy Book
      </button>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    totalBooks: state.book.numberOfBooks,
    msg: state.book.message,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    buyBook: (number) => dispatch(checkAndBuyBook(number)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(BookView);
