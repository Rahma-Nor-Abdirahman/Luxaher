import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; // 🌟 Lagu daray Auth Context
import { getUserProfile } from "../lib/auth"; // 🌟 Lagu daray in profile-ka la soo aqriyo

const Header = () => {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  
  // Profile state-ka si navbar-ka loogu muujiyo xogta saxda ah
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(null);

  const { cart, searchQuery, setSearchQuery } = useCart();
  const { user } = useAuth(); // 🌟 Hubi haddii uu user jiro
  const navigate = useNavigate();

  // Tirada alaabta dambiisha ku jirta
  const totalItems = cart ? cart.reduce((sum, item) => sum + item.qty, 0) : 0;

  // Soo aqri xogta qofka marka uu user-ku isbedelo
  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const data = await getUserProfile(user.id);
          if (data) {
            setUsername(data.username || "");
            setAvatarUrl(data.avatar_url || null);
          }
        } catch (error) {
          console.log("Error loading header profile:", error);
        }
      }
    };
    fetchProfile();
  }, [user]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      navigate("/"); 
    } else {
      if (window.location.pathname !== "/shop") {
        navigate("/shop");
      }
    }
  };

  const linkClass =
    "relative text-[#F5F3FF] transition-all duration-300 hover:text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50 bg-[#7C4DF3] border-b border-[#6D28D9] shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-24">

          {/* LOGO */}
          <div className="flex flex-col">
            <Link
              to="/"
              className="text-3xl font-serif tracking-widest text-[#F5F3FF] transition hover:scale-105"
            >
              LUXAHER
            </Link>
            <span className="text-xs uppercase tracking-[4px] text-[#F5F3FF]">
              Women's Fashion
            </span>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className={linkClass}>Home</Link>
            <Link to="/shop" className={linkClass}>Shop</Link>
            <Link to="/about" className={linkClass}>About</Link>
            <Link to="/contact" className={linkClass}>Contact</Link>
          </nav>

          {/* ICONS */}
          <div className="hidden md:flex items-center gap-5 text-[#F5F3FF]">

            {/* SEARCH BOX SYSTEM */}
            <div className="flex items-center gap-2 relative">
              {showSearch && (
                <input
                  type="text"
                  placeholder="Raadi alaabta..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm outline-none w-48 transition-all duration-300"
                  autoFocus
                />
              )}
              <Search 
                onClick={() => setShowSearch(!showSearch)}
                className="w-5 h-5 cursor-pointer hover:text-white transition" 
              />
            </div>

            {/* CART */}
            <Link to="/cart" className="relative">
              <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-white transition" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-[#7C4DF3] text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* 🌟 AUTH DYNAMIC BUTTONS (DESKTOP) */}
            {user ? (
              <Link
                to="/profile"
                className="flex items-center gap-2.5 bg-[#6D28D9] hover:bg-[#5B21B6] border border-[#F5F3FF]/20 px-3 py-1.5 rounded-full transition duration-300"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/50 bg-purple-100 flex items-center justify-center">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-4 h-4 text-[#7C4DF3]" />
                  )}
                </div>
                <span className="text-sm font-medium text-white max-w-[100px] truncate">
                  {username || "Profile"}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="bg-white text-[#7C4DF3] px-4 py-2 rounded-lg text-sm font-semibold transition hover:scale-105 hover:shadow-lg"
              >
                Login
              </Link>
            )}

          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden text-[#F5F3FF]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-[#7C4DF3] overflow-hidden transition-all duration-500 ${
          open ? "max-h-[550px] py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 text-[#F5F3FF]">

          {/* MOBILE SEARCH */}
          <div className="flex items-center bg-[#6D28D9] rounded-lg px-3 py-2 gap-2 mb-2">
            <Search className="w-4 h-4 opacity-80" />
            <input
              type="text"
              placeholder="Raadi alaabta..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="bg-transparent text-white placeholder-purple-200 text-sm outline-none w-full"
            />
          </div>

          <Link onClick={() => setOpen(false)} className={linkClass} to="/">Home</Link>
          <Link onClick={() => setOpen(false)} className={linkClass} to="/shop">Shop</Link>
          <Link onClick={() => setOpen(false)} className={linkClass} to="/about">About</Link>
          <Link onClick={() => setOpen(false)} className={linkClass} to="/contact">Contact</Link>

          {/* 🌟 MOBILE BUTTONS WITH PROFILE CONDITION */}
          <div className="flex flex-col gap-3 pt-4 border-t border-purple-400">
            {user ? (
              <Link
                to="/profile"
                className="flex items-center justify-center gap-3 bg-[#6D28D9] text-white py-2 rounded-lg font-medium"
                onClick={() => setOpen(false)}
              >
                <div className="w-7 h-7 rounded-full overflow-hidden bg-white/20 flex items-center justify-center">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>
                {username || "My Profile"}
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-center border border-white text-white py-2 rounded-lg"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-center bg-white text-[#7C4DF3] py-2 rounded-lg font-semibold"
                  onClick={() => setOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;