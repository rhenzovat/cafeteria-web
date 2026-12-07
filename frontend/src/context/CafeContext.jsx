import { createContext, useContext, useState } from "react";

const CafeContext = createContext();

export function CafeProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [lastOrderCode, setLastOrderCode] = useState("");

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + Number(item.price) * item.qty, 0);

  return (
    <CafeContext.Provider
      value={{
        cart,
        total,
        addToCart,
        updateQty,
        clearCart,
        lastOrderCode,
        setLastOrderCode,
      }}
    >
      {children}
    </CafeContext.Provider>
  );
}

export const useCafe = () => useContext(CafeContext);