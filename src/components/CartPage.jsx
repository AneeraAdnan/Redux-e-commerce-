import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, incrementQuantity, decrementQuantity } from "../features/cart/cartSlice";
import React, { useCallback, useMemo } from "react";

const CartItem = React.memo(function CartItem({ item, onRemove, onIncrement, onDecrement }) {
  console.log("Rendering:", item.title); 
  return (
    <div className="border p-2 rounded flex justify-between items-center mb-2">
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" loading="lazy" />
        <div>
          <h3 className="font-semibold">{item.title} </h3>
          <p>${item.price}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onDecrement(item.id)}
          className="px-2 py-1 bg-gray-300 rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => onIncrement(item.id)}
          className="px-2 py-1 bg-gray-300 rounded"
        >
          +
        </button>
        <button
          onClick={() => onRemove(item.id)}
          className="ml-2 px-3 py-1 bg-red-500 text-white rounded"
        >
          Remove
        </button>
      </div>
    </div>
  );
});

export default function CartPage() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  
  const handleRemove = useCallback((id) => {
    dispatch(removeFromCart(id));
  }, [dispatch]);

  const handleIncrement = useCallback((id) => {
    dispatch(incrementQuantity(id));
  }, [dispatch]);

  const handleDecrement = useCallback((id) => {
    dispatch(decrementQuantity(id));
  }, [dispatch]);


  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">🛒 Your Cart</h2>
      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={handleRemove}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      ))}
      <h3 className="mt-4 text-lg font-semibold">
        Total: ${totalPrice.toFixed(2)}
      </h3>
    </div>
  );
}
