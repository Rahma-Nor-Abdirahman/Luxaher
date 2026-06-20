import React, { useState, useEffect, useMemo } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import  supabase  from "../lib/supabase";

const categories = [
  { id: "all", name: "All Products" },
  { id: "dresses", name: "Dresses" },
  { id: "bags", name: "Bags" },
  { id: "shoes", name: "Shoes" },
  { id: "abayas", name: "Abayas" },
  { id: "accessories", name: "Accessories" },
  { id: "tops", name: "Tops" },
  { id: "skirts", name: "Skirts" },
];

const ShopPage = () => {
  const { searchQuery } = useCart(); // Laga saaray addToCart maadaama halkan loogu baahnayn
  const navigate = useNavigate();

  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(200);
  const [activeImage, setActiveImage] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("id", { ascending: false });

        if (error) throw error;
        setProductsData(data || []);
      } catch (error) {
        console.error("Error fetching products:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getCount = (cat) =>
    cat === "all"
      ? productsData.length
      : productsData.filter((p) => p.category === cat).length;

  const filteredProducts = useMemo(() => {
    return productsData.filter((p) => {
      const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
      const matchesPrice = p.price <= maxPrice;
      const matchesSearch = p.name.toLowerCase().includes((searchQuery || "").toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [productsData, selectedCategory, maxPrice, searchQuery]);

  const changeImage = (id, dir, length) => {
    setActiveImage((prev) => {
      const current = prev[id] || 0;
      let next = current + dir;

      if (next < 0) next = length - 1;
      if (next >= length) next = 0;

      return { ...prev, [id]: next };
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#2E1065] bg-[#F6F3FF]">
        <p className="text-xl font-medium animate-pulse">Loading luxury collection...</p>
      </div>
    );
  }

 return (
  <div className="min-h-screen bg-[#F6F3FF] text-[#2E1065]">
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* ================= CATEGORIES NAVBAR ================= */}
      <div className="mb-8">
        <h2 className="text-sm font-bold uppercase tracking-widest mb-4 text-[#6D28D9]">
          Categories
        </h2>

        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === c.id
                  ? "bg-[#6D28D9] text-white"
                  : "bg-white border border-gray-200 hover:bg-[#EDE9FE]"
              }`}
            >
              {c.name} ({getCount(c.id)})
            </button>
          ))}
        </div>

        {/* PRICE FILTER */}
        <div className="mt-6 max-w-xs">
          <h3 className="text-sm font-bold mb-3 text-[#6D28D9]">
            Price Filter
          </h3>

          <input
            type="range"
            min="0"
            max="200"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full accent-[#6D28D9]"
          />

          <div className="text-xs mt-2">
            Max: <b>${maxPrice}</b>
          </div>
        </div>
      </div>

      {/* ================= PRODUCTS ================= */}
      <main>
        <h1 className="text-2xl font-bold mb-6">
          Luxury Women Collection
        </h1>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-500 font-medium text-lg">
              No results found for "{searchQuery}".
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Please check the spelling or try a different name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => {
              const index = activeImage[p.id] || 0;

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#EDE9FE] hover:shadow-lg transition-all duration-300"
                >
                    {/* IMAGE - Marka la riixo waxay fureysaa ProductDetailsPage */}
                    <div 
                      className="relative h-72 cursor-pointer overflow-hidden"
                      onClick={() => navigate(`/product/${p.id}`)}
                    >
                      <img
                        src={p.images[index]}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        alt={p.name}
                      />

                      {p.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // Si uusan bogga u guurin marka falaarta la riixo
                              changeImage(p.id, -1, p.images.length);
                            }}
                            className="absolute left-2 top-1/2 bg-white px-2 rounded-full shadow z-10 hover:bg-[#EDE9FE] transition"
                          >
                            ‹
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // Si uusan bogga u guurin marka falaarta la riixo
                              changeImage(p.id, 1, p.images.length);
                            }}
                            className="absolute right-2 top-1/2 bg-white px-2 rounded-full shadow z-10 hover:bg-[#EDE9FE] transition"
                          >
                            ›
                          </button>
                        </>
                      )}
                    </div>

                    {/* INFO */}
                    <div className="p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider">
                        {p.category}
                      </p>

                      <h3 
                        className="font-semibold capitalize cursor-pointer hover:text-[#8B5CF6] transition-colors mt-1"
                        onClick={() => navigate(`/product/${p.id}`)}
                      >
                        {p.name}
                      </h3>

                      <div className="mt-2 text-[#8B5CF6] font-bold">
                        ${p.price}
                      </div>

                      {/* BADHANKA CUSUB: Hadda wuxuu geynayaa Product Details si uu qofku uga doorto tirada */}
                      <button
                        onClick={() => navigate(`/product/${p.id}`)}
                        className="mt-3 w-full bg-[#8B5CF6] text-white py-2.5 rounded-xl hover:bg-[#7C3AED] transition-colors font-medium tracking-wide uppercase text-xs cursor-pointer shadow-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ShopPage;