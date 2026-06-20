import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import supabase from '../lib/supabase'; // Hubi in jidkani sax yahay

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  // Waxay xisaabinaysaa lacagta guud ee alaabta cart-ka ku jirta
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Tallaabada: Check User ➔ Login (Haddaanu ku jirin) ➔ Checkout (Haddii uu ku jiro)
  const handleCheckout = async () => {
    // Ka soo dhex bixi user-ka hadda dhex jooga Supabase
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Haddaanu user jirin (Not Logged In? ➔ Register/Login)
      navigate("/login");
    } else {
      // Haddii uu jiro (➔ Checkout)
      navigate("/checkout");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          Your cart is empty 🛒
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">

          {/* PRODUCTS LIST */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-white shadow-md p-4 rounded-xl"
              >
                <img
                  src={item.image || item.images?.[0]}
                  className="w-20 h-20 object-cover rounded-lg"
                  alt={item.name}
                />

                <div className="flex-1">
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-500">
                    {item.qty} x ${item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-md h-fit">
            <h2 className="text-xl font-bold mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr className="mb-4" />

            <div className="flex justify-between font-bold mb-6">
              <span>Total</span>
              <span>${total}</span>
            </div>

            {/* Badanka kicinaya handleCheckout */}
            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
            >
              Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-3 text-red-500 text-sm hover:underline"
            >
              Clear Cart
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default CartPage;