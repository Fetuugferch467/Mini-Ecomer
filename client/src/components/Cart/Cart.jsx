import { useEffect, useState } from "react";
import {
  getCartAPI,
  updateQuantityAPI,
  removeFromCartAPI
} from "../../services/CartServices";
import "./Cart.css";

function Cart() {
  const userId = "12345";  
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    const res = await getCartAPI(userId);
    console.log("API Response:", res.data);

    // your backend returns an array directly: [ { item... } ]
    setCartItems(res.data || []);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const increaseQty = async (item) => {
    await updateQuantityAPI(item._id, item.quantity + 1);
    fetchCart();
  };

  const decreaseQty = async (item) => {
    if (item.quantity === 1) return;
    await updateQuantityAPI(item._id, item.quantity - 1);
    fetchCart();
  };

  const removeItem = async (itemId) => {
    await removeFromCartAPI(itemId);
    fetchCart();
  };

  // FIXED: correct price path
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map((item) => (
        <div className="cart-item" key={item._id}>
          <img src={item.image} alt="" />

          <div className="info">
            <h4>{item.title}</h4>
            <p>${item.price}</p>

            <div className="qty">
              <button onClick={() => decreaseQty(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item)}>+</button>
            </div>
          </div>

          <button className="remove-btn" onClick={() => removeItem(item._id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ${totalAmount.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;
