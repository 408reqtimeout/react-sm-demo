import { useState, useEffect } from "react";

const PRODUCTS = [
  { id: 1, name: "Keyboard", price: 1500 },
  { id: 2, name: "Mouse", price: 700 },
];

const CSS = `
  body { margin: 0; background: #0b0f1a; color: #f1f5f9; font-family: system-ui, sans-serif; }
  main { max-width: 420px; margin: 0 auto; padding: 24px; }
  h1 { color: #61dafb; }
  h2 { border-top: 1px solid #27304a; padding-top: 16px; }
  h3 { color: #ffd166; font-size: 24px; }
  button { background: #3b82f6; color: white; border: 0; border-radius: 10px; padding: 10px 14px; margin: 0 8px 8px 0; font-weight: 600; cursor: pointer; }
  button:active { transform: scale(0.95); }
  main > p { display: flex; justify-content: space-between; align-items: center; background: #161c2c; border-radius: 12px; padding: 10px 14px; }
  main > p button { background: #2a3552; margin: 0; }
  input { box-sizing: border-box; width: 100%; background: #161c2c; color: inherit; border: 1px solid #27304a; border-radius: 10px; padding: 12px; margin-bottom: 10px; font-size: 16px; }
`;

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  // 1. Lazy initial state: loadCart runs for the first render only
  const [cart, setCart] = useState(loadCart);
  // 2. Object state
  const [form, setForm] = useState({ name: "", city: "" });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // 3. Functional update + never mutate arrays
  function addToCart(product) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (!found) return [...prev, { ...product, qty: 1 }];
      return prev.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  // 4. Copy the object, change one field
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // 5. Derived value: no extra state needed
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main>
      <style>{CSS}</style>
      <h1>Shop</h1>
      {PRODUCTS.map((p) => (
        <button key={p.id} onClick={() => addToCart(p)}>
          Add {p.name} (₹{p.price})
        </button>
      ))}

      <h2>Cart</h2>
      {cart.map((item) => (
        <p key={item.id}>
          {item.name} × {item.qty}{" "}
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </p>
      ))}
      <h3>Total: ₹{total}</h3>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="city" placeholder="City" value={form.city} onChange={handleChange} />

      {/* 6. A new key resets the component's state */}
      <GiftNote key={cart.length} />
    </main>
  );
}

function GiftNote() {
  const [note, setNote] = useState("");
  return (
    <p>
      <input placeholder="Gift note" value={note} onChange={(e) => setNote(e.target.value)} />
    </p>
  );
}
