import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ id, product_name, price, unit, product_image, qty }]

  function addToCart(product) {
    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.id === product.id ? { ...it, qty: it.qty + 1 } : it
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((it) => it.id !== productId));
  }

  const totalItems = useMemo(() => items.reduce((sum, it) => sum + it.qty, 0), [items]);
  const totalPrice = useMemo(
    () => items.reduce((sum, it) => sum + it.qty * Number(it.price), 0),
    [items]
  );

  const value = { items, addToCart, removeFromCart, totalItems, totalPrice };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
