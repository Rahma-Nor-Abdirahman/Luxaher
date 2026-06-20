import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { ArrowRight, Heart } from 'lucide-react';
import image from '../assets/image.png';
import supabase from '../lib/supabase'; // 🌟 Supabase halkan ayaa lagu soo xiray

export default function WomenFashionHomePage() {
  const navigate = useNavigate(); 
  const [hidePrices, setHidePrices] = useState(false);

  // 🌟 STATE CUSUB: Waxaa loogu talagalay alaabta dynamic-ga ah ee New Arrivals
  const [newArrivals, setNewArrivals] = useState([]);
  const [loadingNewArrivals, setLoadingNewArrivals] = useState(true);

  // 🌟 EFFECT CUSUB: Ka soo qaad 4-ta alaabood ee ugu dambeeyay Supabase
  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        setLoadingNewArrivals(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: false }) // Midda ugu dambaysa id-keeda ayaa weyn, sidaas darteed hoos u tiri
          .limit(4); // Kaliya 4 alaabood na tusi

        if (error) throw error;
        setNewArrivals(data || []);
      } catch (error) {
        console.error("Error fetching new arrivals:", error.message);
      } finally {
        setLoadingNewArrivals(false);
      }
    };

    fetchNewArrivals();
  }, []);

  const handleViewCollection = () => {
    setHidePrices(true); 
    const productsSection = document.getElementById('products-display');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' }); 
    }
  };

  const handleShopNow = () => {
    setHidePrices(false); 
    navigate('/shop');
  };

  return (
    <div className="bg-[#FAF5FF] text-[#2E1065] min-h-screen font-sans antialiased">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="bg-[#F5F3FF] shadow-lg rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center p-8 lg:p-16 relative border border-[#EDE9FE]">
          
          {/* LEFT CONTENT */}
          <div className="space-y-6 z-10">
            <span className="text-xs font-semibold tracking-widest text-[#8B5CF6] uppercase block">
              Summer 2026 Collection
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-[#2E1065] leading-none">
              Elegant <br /> Women Fashion <br /> Collection
            </h1>
            <p className="text-[#6D28D9] max-w-sm text-sm">
              Discover the latest women fashion, accessories, and premium quality outfits made for modern elegance.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button 
                onClick={handleShopNow}
                className="bg-[#8B5CF6] hover:bg-[#7c4df3] text-white px-8 py-3.5 rounded-full text-sm font-medium transition flex items-center gap-2 shadow-sm cursor-pointer"
              >
                SHOP NOW <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={handleViewCollection}
                className="border border-[#d9d4ff] hover:bg-white text-[#2E1065] px-8 py-3.5 rounded-full text-sm font-medium transition flex items-center gap-2 cursor-pointer"
              >
                VIEW COLLECTION <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-12 border-t border-[#d9d4ff] max-w-md">
              <div>
                <p className="text-xs font-bold text-[#2E1065]">🔮 Free Shipping</p>
                <p className="text-[11px] text-[#7C3AED]">Orders over $50</p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2E1065]">🔄 Easy Returns</p>
                <p className="text-[11px] text-[#7C3AED]">7 days return</p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2E1065]">🔒 Secure Payment</p>
                <p className="text-[11px] text-[#7C3AED]">Card & E-wallet</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="absolute w-[460px] h-[460px] bg-[#F5F3FF] rounded-full blur-3xl opacity-80"></div>
            <div className="relative w-80 h-80 lg:w-[440px] lg:h-[440px] bg-[#F5F3FF] rounded-full flex items-center justify-center border border-[#EDE9FE] overflow-hidden">
              <img
                src="/src/assets/image.png"
                alt="fashion"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      <div id="products-display" className="scroll-mt-24">
        {/* MAIN GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">

            {/* CATEGORIES */}
            <div>
              <h2 className="text-xl font-bold text-[#2E1065]">Popular Categories</h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-6">
                {[
                  { name: "Dresses", img: "https://i.pinimg.com/736x/ca/57/aa/ca57aa9a3669d74e19fd748a86065371.jpg" },
                  { name: "Hijabs", img: "https://i.pinimg.com/736x/52/d5/7a/52d57ad09ca1db55a6764cd8d88e663d.jpg" },
                  { name: "Bags", img: "https://i.pinimg.com/736x/81/48/2b/81482b15fafa7ceb6740945fafaac1b3.jpg" },
                  { name: "Shoes", img: "https://i.pinimg.com/1200x/07/28/39/072839a69a38bd10559a043b34b615ce.jpg" },
                  { name: "Skirts", img: "https://i.pinimg.com/736x/9a/d5/2f/9ad52f290c0325e8b888073398629502.jpg" },
                  { name: "Accessories", img: "https://i.pinimg.com/1200x/1f/89/3d/1f893d13225adc2e249f0296852d234d.jpg" },
                ].map((cat, idx) => (
                  <div key={idx} className="group bg-white border border-[#EDE9FE] rounded-2xl overflow-hidden cursor-pointer hover:border-[#8B5CF6] transition">
                    <div className="h-20 overflow-hidden">
                      <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                    </div>
                    <div className="p-2 text-center">
                      <p className="text-[11px] font-semibold text-[#6D28D9] group-hover:text-[#8B5CF6] transition">{cat.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>  

            {/* BEST SELLERS */}
            <div>
              <h2 className="text-xl font-bold text-[#2E1065]">Best Sellers</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {[
                  { name: 'Silk Dress', price: '$45.00', rating: '9.9', img: 'https://i.pinimg.com/1200x/bf/04/76/bf0476c55fcbe8ef4b3ee0c1065085eb.jpg' },
                  { name: 'Leather Bag', price: '$29.99', rating: '9.8', img: 'https://i.pinimg.com/736x/5e/39/b9/5e39b9fe587cbcd991474dfdee5a6798.jpg' },
                  { name: 'Modern Abaya', price: '$55.00', rating: '9.7', img: 'https://i.pinimg.com/736x/19/5c/e0/195ce00ea6e0113b89e4836c9bc1545f.jpg' },
                  { name: 'Women Shoes', price: '$34.99', rating: '9.6', img: 'https://i.pinimg.com/736x/d8/58/4c/d8584cbaa3ea3c31b5926c010dda6873.jpg' },
                ].map((prod, idx) => (
                  <div key={idx} className="group">
                    <div className="bg-white border border-[#EDE9FE] rounded-2xl overflow-hidden aspect-[3/4] relative">
                      <img src={prod.img} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <Heart className="absolute top-3 right-3 w-4 h-4 text-white/80 hover:text-red-500 transition cursor-pointer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      {!hidePrices && (
                        <div className="absolute bottom-3 left-3 text-white text-xs font-bold bg-[#8B5CF6]/90 px-2 py-0.5 rounded">
                          {prod.price}
                        </div>
                      )}
                    </div>
                    <h3 className="text-xs font-bold mt-3 text-[#2E1065] group-hover:text-[#8B5CF6] transition">{prod.name}</h3>
                    <div className="flex justify-between text-xs text-[#7C3AED]">
                      <span>⭐ {prod.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT BANNER */}
          <div className="bg-white border border-[#EDE9FE] rounded-3xl p-8 relative overflow-hidden group flex items-center justify-center text-center min-h-[300px]">
            <img
              src="/src/assets/image.png"
              alt="Fashion"
              className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition duration-300"
            />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-[#2E1065]">
                Modern <span className="text-[#8B5CF6]">Fashion</span>
              </h2>
              <p className="text-[#7C3AED] text-xs mt-4">Elegance. Confidence. Style.</p>
              <button 
                onClick={handleShopNow}
                className="mt-6 bg-[#8B5CF6] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#7c4df3] transition cursor-pointer"
              >
                EXPLORE COLLECTION
              </button>
            </div>
          </div>
        </section>

        {/* 🌟 NEW ARRIVALS SECTION */}
        <section className="max-w-7xl mx-auto px-4 py-16 border-t border-[#EDE9FE]">
          <h2 className="text-2xl font-bold text-center text-[#2E1065]">New Arrivals</h2>
          <p className="text-center text-xs text-[#7C3AED] mt-2">Latest fashion updates this week</p>

          {loadingNewArrivals ? (
            <div className="text-center py-12 text-[#8B5CF6] text-sm font-medium animate-pulse">
              Loading new arrivals...
            </div>
          ) : newArrivals.length === 0 ? (
            <div className="text-center py-12 text-[#7C3AED] text-xs">
              No new arrivals added yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {newArrivals.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#EDE9FE] rounded-2xl p-4 hover:shadow-md hover:border-[#8B5CF6] transition cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <span className="text-[10px] bg-[#8B5CF6] text-white px-2 py-1 rounded-full uppercase font-bold tracking-wider">
                    New
                  </span>
                  <img
                    src={item.images?.[0] || "/src/assets/image.png"}
                    alt={item.name}
                    className="h-40 w-full object-cover rounded-xl mt-4 hover:scale-105 transition duration-300"
                  />
                  <h3 className="text-xs font-bold mt-2 text-[#2E1065] capitalize truncate">
                    {item.name}
                  </h3>
                  
                  {!hidePrices && (
                    <p className="text-[#8B5CF6] text-xs font-semibold mt-1">
                      ${item.price}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

    </div>
  );
}