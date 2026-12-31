import { createContext, useContext, useEffect, useState } from "react";
import initialProducts from "../data/products";

const StoreContext = createContext();
export const useStore = () => useContext(StoreContext);

export const money = (n) => "₹" + Number(n).toFixed(2);

export function calcTotals(items, discountPct) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = items.reduce((s, i) => s + (i.price * i.qty * i.gst) / 100, 0);
  const discount = ((subtotal + gst) * discountPct) / 100;
  return { subtotal, gst, discount, total: subtotal + gst - discount };
}

function load(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => load("products", initialProducts));
  const [bills, setBills] = useState(() => load("bills", []));
  const [cart, setCart] = useState([]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  // ----- products -----
  const saveProduct = (p) => {
    if (p.id) setProducts(products.map((x) => (x.id === p.id ? p : x)));
    else setProducts([...products, { ...p, id: Date.now() }]);
  };
  const deleteProduct = (id) => setProducts(products.filter((p) => p.id !== id));

  // ----- cart -----
  const addToCart = (p) => {
    const inCart = cart.find((i) => i.id === p.id);
    if (inCart) {
      if (inCart.qty < p.stock) changeQty(p.id, 1);
    } else if (p.stock > 0) {
      setCart([...cart, { id: p.id, name: p.name, price: p.price, gst: p.gst, qty: 1 }]);
    }
  };
  const changeQty = (id, delta) => {
    const stock = products.find((p) => p.id === id)?.stock ?? 0;
    setCart(
      cart
        .map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + delta, stock) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  // ----- checkout -----
  const checkout = (customer, discountPct) => {
    const bill = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      customer: customer || "Walk-in customer",
      discountPct,
      items: cart,
      ...calcTotals(cart, discountPct),
    };
    setProducts(
      products.map((p) => {
        const sold = cart.find((i) => i.id === p.id);
        return sold ? { ...p, stock: p.stock - sold.qty } : p;
      })
    );
    setBills([bill, ...bills]);
    setCart([]);
    return bill;
  };

  return (
    <StoreContext.Provider
      value={{ products, bills, cart, saveProduct, deleteProduct, addToCart, changeQty, checkout }}
    >
      {children}
    </StoreContext.Provider>
  );
}
