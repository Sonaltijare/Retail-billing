import { useStore, money } from "../context/StoreContext.jsx";

export default function Dashboard() {
  const { products, bills } = useStore();
  const sales = bills.reduce((s, b) => s + b.total, 0);
  const low = products.filter((p) => p.stock < 10);

  const stats = [
    ["Total sales", money(sales)],
    ["Bills created", bills.length],
    ["Products", products.length],
    ["Low stock items", low.length],
  ];

  return (
    <>
      <h4 className="mb-3">Dashboard</h4>
      <div className="row g-3 mb-4">
        {stats.map(([label, value]) => (
          <div className="col-6 col-md-3" key={label}>
            <div className="card stat shadow-sm">
              <div className="card-body">
                <div className="text-muted small">{label}</div>
                <div className="fs-4 fw-bold">{value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="card shadow-sm">
        <div className="card-header fw-semibold">Products that need restocking (under 10)</div>
        <ul className="list-group list-group-flush">
          {low.length === 0 && <li className="list-group-item">All products are well stocked.</li>}
          {low.map((p) => (
            <li key={p.id} className="list-group-item d-flex justify-content-between">
              {p.name}
              <span className="badge text-bg-danger">{p.stock} left</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
