import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // 🌟 WAXA KA DHIMNAA: State-ka maamulaya qoraalka la raadinayo
  const [searchQuery, setSearchQuery] = useState("");

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // REMOVE ITEM
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // CLEAR CART
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      /* 🌟 WAXA KA DHIMNAA: Halkan waxaa lagu daray labada state ee search-ka */
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        clearCart, 
        searchQuery, 
        setSearchQuery 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);