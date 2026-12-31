import { useState } from "react";
import { useStore, calcTotals, money } from "../context/StoreContext.jsx";

export default function Billing({ onBill }) {
  const { products, cart, addToCart, changeQty, checkout } = useStore();
  const [search, setSearch] = useState("");
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState(0);

  const shown = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  const t = calcTotals(cart, discount);

  const generate = () => onBill(checkout(customer, discount));

  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <h5>Pick products</h5>
        <input className="form-control mb-3" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="list-group product-list">
          {shown.map((p) => (
            <button
              key={p.id}
              className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
              disabled={p.stock === 0}
              onClick={() => addToCart(p)}
            >
              <span>
                {p.name}
                <small className="d-block text-muted">{money(p.price)} · GST {p.gst}%</small>
              </span>
              {p.stock === 0 ? (
                <span className="badge text-bg-secondary">Out of stock</span>
              ) : (
                <span className="badge text-bg-primary">{p.stock} in stock</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="col-lg-6">
        <h5>Current bill</h5>
        <div className="card shadow-sm">
          <div className="card-body">
            <input className="form-control mb-3" placeholder="Customer name (optional)" value={customer} onChange={(e) => setCustomer(e.target.value)} />

            {cart.length === 0 ? (
              <p className="text-muted">The cart is empty. Click a product to add it.</p>
            ) : (
              <table className="table table-sm align-middle">
                <tbody>
                  {cart.map((i) => (
                    <tr key={i.id}>
                      <td>{i.name}</td>
                      <td className="text-nowrap">
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(i.id, -1)}>−</button>
                        <span className="mx-2">{i.qty}</span>
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(i.id, 1)}>+</button>
                      </td>
                      <td className="text-end">{money(i.price * i.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div className="d-flex align-items-center gap-2 mb-3">
              <label className="me-auto">Discount %</label>
              <input className="form-control" style={{ width: 90 }} type="number" min="0" max="100" value={discount} onChange={(e) => setDiscount(Math.min(100, Math.max(0, Number(e.target.value))))} />
            </div>

            <div className="d-flex justify-content-between"><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
            <div className="d-flex justify-content-between"><span>GST</span><span>{money(t.gst)}</span></div>
            <div className="d-flex justify-content-between"><span>Discount</span><span>− {money(t.discount)}</span></div>
            <hr />
            <div className="d-flex justify-content-between fs-5 fw-bold"><span>Grand total</span><span>{money(t.total)}</span></div>

            <button className="btn btn-primary w-100 mt-3" disabled={cart.length === 0} onClick={generate}>
              Generate bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
