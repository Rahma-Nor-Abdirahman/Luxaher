import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import supabase from "../lib/supabase";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  // FETCH PRODUCT
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);

        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;

        setProduct(data);

        if (data?.images?.length > 0) {
          setActiveImg(data.images[0]);
        }

        setTotalPrice(data.price);
      } catch (error) {
        console.error("Error loading product details:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  // LIVE TOTAL PRICE UPDATE
  useEffect(() => {
    if (product) {
      setTotalPrice(product.price * quantity);
    }
  }, [quantity, product]);

  if (loading) {
    return (
      <div className="text-center py-20 text-[#2E1065]">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 text-[#2E1065] font-serif">
        Product not found 🛍️
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-16 text-[#2E1065] bg-[#F6F3FF] min-h-screen">

      <div className="flex flex-col md:flex-row gap-12">

        {/* IMAGES */}
        <div className="md:w-1/2 flex gap-4">
          <div className="w-1/5 flex flex-col gap-4">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                onClick={() => setActiveImg(img)}
                className={`aspect-[2/3] object-cover cursor-pointer rounded-lg border transition-all ${
                  activeImg === img
                    ? "border-[#8B5CF6] scale-105 shadow-md"
                    : "border-transparent hover:border-[#8B5CF6]/50"
                }`}
              />
            ))}
          </div>

          <div className="w-4/5">
            <img
              src={activeImg || product.images?.[0]}
              alt={product.name}
              className="w-full max-h-[600px] object-cover rounded-2xl shadow-xl border border-[#EDE9FE]"
            />
          </div>
        </div>

        {/* INFO */}
        <div className="md:w-1/2 space-y-6 flex flex-col justify-center">

          <span className="text-xs text-[#7C3AED] uppercase tracking-widest font-medium">
            {product.category}
          </span>

          <h1 className="text-3xl font-serif font-bold capitalize">
            {product.name}
          </h1>

          {/* LIVE PRICE */}
          <p className="text-2xl font-bold text-[#8B5CF6]">
            ${totalPrice}
          </p>

          <p className="text-[#6D28D9] text-sm leading-relaxed border-t border-b border-[#EDE9FE] py-4">
            Premium quality product designed for modern style and comfort.
          </p>

          {/* QUANTITY */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Quantity:</span>

            <div className="flex items-center bg-white border border-[#EDE9FE] rounded-xl overflow-hidden">
              
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-[#7C3AED] font-bold hover:bg-[#F5F3FF]"
              >
                -
              </button>

              <span className="px-4 py-2 font-bold">{quantity}</span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 text-[#7C3AED] font-bold hover:bg-[#F5F3FF]"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={() => {
              addToCart({
                ...product,
                qty: quantity,
              });

              navigate("/cart");
            }}
            className="w-full bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7C3AED] text-white py-3.5 rounded-xl font-bold tracking-widest uppercase shadow-lg hover:opacity-90 transition"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;