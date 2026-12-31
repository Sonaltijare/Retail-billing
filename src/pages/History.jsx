import { useStore, money } from "../context/StoreContext.jsx";

export default function History({ onView }) {
  const { bills } = useStore();

  return (
    <>
      <h4 className="mb-3">Bill History</h4>
      <div className="table-responsive">
        <table className="table table-striped bg-white align-middle">
          <thead>
            <tr><th>Bill no</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th></th></tr>
          </thead>
          <tbody>
            {bills.length === 0 && (
              <tr><td colSpan="6" className="text-center text-muted">No bills yet. Create one from New Bill.</td></tr>
            )}
            {bills.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.date}</td>
                <td>{b.customer}</td>
                <td>{b.items.length}</td>
                <td>{money(b.total)}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => onView(b)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
