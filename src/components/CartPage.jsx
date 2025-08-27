import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, incrementQuantity, decrementQuantity } from "../features/cart/cartSlice";


export default function CartComponent() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();


  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 italic">No items in your cart yet</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition"
              >
                <div>
                  <h4 className="text-gray-800 font-semibold">{item.title}</h4>
                  <p className="text-sm text-gray-500">
                    Price: ${item.price}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatch(decrementQuantity(item.id))}
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                    >
                      −
                    </button>
                    <span className="px-2 font-medium">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(incrementQuantity(item.id))}
                      className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>

              
                  <span className="font-semibold text-green-600">
                    ${item.price * item.quantity}
                  </span>

    
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

        
          <div className="flex justify-end mt-6 border-t pt-4">
            <h3 className="text-xl font-bold text-gray-800">
              Total: <span className="text-green-600">${totalPrice.toFixed(2)}</span>
            </h3>
          </div>
        </>
      )}
    </div>
  );
}
