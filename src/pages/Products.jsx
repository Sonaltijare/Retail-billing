import { useState } from "react";
import { useStore, money } from "../context/StoreContext.jsx";

const empty = { name: "", price: "", stock: "", gst: "" };

export default function Products() {
  const { products, saveProduct, deleteProduct } = useStore();
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    saveProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      gst: Number(form.gst),
    });
    setForm(empty);
  };

  const shown = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h4 className="mb-3">Products</h4>
      <form className="row g-2 mb-4" onSubmit={submit}>
        <div className="col-12 col-md-4">
          <input className="form-control" name="name" placeholder="Product name" value={form.name} onChange={change} required />
        </div>
        <div className="col-4 col-md-2">
          <input className="form-control" name="price" type="number" min="0" placeholder="Price" value={form.price} onChange={change} required />
        </div>
        <div className="col-4 col-md-2">
          <input className="form-control" name="stock" type="number" min="0" placeholder="Stock" value={form.stock} onChange={change} required />
        </div>
        <div className="col-4 col-md-2">
          <input className="form-control" name="gst" type="number" min="0" placeholder="GST %" value={form.gst} onChange={change} required />
        </div>
        <div className="col-12 col-md-2 d-flex gap-2">
          <button className="btn btn-primary flex-grow-1">{form.id ? "Update" : "Add product"}</button>
          {form.id && (
            <button type="button" className="btn btn-outline-secondary" onClick={() => setForm(empty)}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <input className="form-control mb-3" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="table-responsive">
        <table className="table table-striped bg-white align-middle">
          <thead>
            <tr><th>Name</th><th>Price</th><th>Stock</th><th>GST</th><th></th></tr>
          </thead>
          <tbody>
            {shown.length === 0 && (
              <tr><td colSpan="5" className="text-center text-muted">No products found. Add one above.</td></tr>
            )}
            {shown.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{money(p.price)}</td>
                <td>{p.stock < 10 ? <span className="badge text-bg-danger">{p.stock}</span> : p.stock}</td>
                <td>{p.gst}%</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setForm(p)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
