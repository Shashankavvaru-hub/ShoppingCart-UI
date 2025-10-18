import { createContext, useContext, useState } from "react";

export const cartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const clearCart =()=> setCart([]);
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) => {
          if (item.id === product.id) {
            return { ...item, qty: item.qty + 1 };
          }
          return item;
        });
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <cartContext.Provider value={{ cart, addToCart,removeFromCart,clearCart }}>
      {children}
    </cartContext.Provider>
  );
}

export function useCart() {
  return useContext(cartContext);
}
