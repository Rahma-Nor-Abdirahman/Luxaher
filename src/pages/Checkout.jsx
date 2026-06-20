import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import supabase from "../lib/supabase";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // Calculate Total
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Payment ➜ Order
  const placeOrder = async (e) => {
    e.preventDefault();

    if (!address || !phone) return;

    setLoading(true);

    // Get logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return navigate("/login");
    }

    // Save order to Supabase
    const { error } = await supabase.from("orders").insert([
      {
        user_id: user.id,
        items: cart,
        total_price: total,
        shipping_address: address,
        phone_number: phone,
        status: "pending",
      },
    ]);

    setLoading(false);

    if (error) {
      console.error(error.message);
    } else {
      clearCart();
      navigate("/profile");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] py-16 px-4">
      <div className="max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl border border-[#8B5CF6]/20">

        {/* PAGE TITLE */}
        <h1 className="text-3xl font-serif font-bold mb-6 text-[#2E1065] text-center tracking-wide">
          Checkout
        </h1>

        <form onSubmit={placeOrder} className="space-y-5">

          {/* SHIPPING ADDRESS */}
          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-[#2E1065]/70 mb-2">
              Shipping Address
            </label>

            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Example: Hodan, Mogadishu"
              className="w-full border border-[#8B5CF6]/40 bg-[#F5F3FF] text-[#2E1065] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#7C3AED] focus:border-[#7C3AED] outline-none transition-all placeholder:text-gray-400"
              required
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-[#2E1065]/70 mb-2">
              Phone Number
            </label>

            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+252 61XXXXXXX"
              className="w-full border border-[#8B5CF6]/40 bg-[#F5F3FF] text-[#2E1065] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#7C3AED] focus:border-[#7C3AED] outline-none transition-all placeholder:text-gray-400"
              required
            />
          </div>

          {/* TOTAL */}
          <div className="pt-4 border-t border-[#8B5CF6]/20 mt-6">
            <div className="flex justify-between font-serif font-bold text-xl text-[#2E1065]">
              <span>Total</span>
              <span className="text-[#7C3AED]">${total}</span>
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading || cart.length === 0}
            className="w-full bg-[#7C3AED] text-white py-4 rounded-xl font-medium tracking-widest hover:bg-[#6D28D9] transition-all duration-200 uppercase shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed mt-4 cursor-pointer"
          >
            {loading ? "Processing..." : "Pay & Order"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Checkout;