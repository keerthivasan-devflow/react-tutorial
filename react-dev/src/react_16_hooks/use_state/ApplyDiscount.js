// Example 1: Imagine an e-commerce application where a customer purchases a product worth ₹5,000.
// The application needs to apply three discounts:
// 1. Festival discount: ₹500
// 2. Coupon discount: ₹300
// 3. Cashback discount: ₹200

import { useState } from "react";

function totalPrice() {
  console.log("Initializer Function");
  return 5000;
}

const ApplyDiscount = () => {
  let [price, setPrice] = useState(() => totalPrice());

  const CalculatePrice = () => {
    setPrice((price) => price - 500);
    setPrice((price) => price - 300);
    setPrice((price) => price - 1000);
  };

  return (
    <div>
      <h1>Total Price of a Product - {price}</h1>
      <button onClick={CalculatePrice}>Apply Discounts</button>
    </div>
  );
};

export default ApplyDiscount;

// Example 2: Let's take a real-time e-commerce shopping cart – Remove multiple products and update the cart total.
import { useState } from "react";

export function ShoppingCart() {
  const [cartTotal, setCartTotal] = useState(57000);

  const clearSelectedItems = () => {
    setCartTotal((prevTotal) => prevTotal - 50000);
    setCartTotal((prevTotal) => prevTotal - 5000);
    setCartTotal((prevTotal) => prevTotal - 2000);
  };

  return (
    <div>
      <h2>Cart Total: ₹{cartTotal}</h2>

      <button onClick={clearSelectedItems}>Clear Selected Items</button>
    </div>
  );
}
