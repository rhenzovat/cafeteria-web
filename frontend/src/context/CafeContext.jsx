import { createContext, useContext, useState } from "react";
import { menuItems as initialMenu } from "../data/menuItems";

const CafeContext = createContext();

export function CafeProvider({ children }) {
  const [products, setProducts] = useState(initialMenu);
  const [cart, setCart] = useState([]);
  const [lastOrderCode, setLastOrderCode] = useState("");


  //para agregar un cafe mas a la carta

  const addProduct = (newProduct) => {
    setProducts((prev) => [
      ...prev,
      {
        ...newProduct,
        id: Date.now(), // ID temporal hasta que venga de la BD
        price: Number(newProduct.price),
      },
    ]);
  };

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
        products,
        addProduct,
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