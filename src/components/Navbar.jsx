const links = [
  ["dashboard", "Dashboard"],
  ["products", "Products"],
  ["billing", "New Bill"],
  ["history", "Bill History"],
];

export default function Navbar({ page, setPage, onLogout }) {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary no-print">
      <div className="container">
        <span className="navbar-brand fw-bold">
          Retail<span>Bill</span>
        </span>
        <div className="d-flex flex-wrap gap-2 align-items-center">
          {links.map(([key, label]) => (
            <button
              key={key}
              className={"btn btn-sm " + (page === key ? "btn-light" : "btn-outline-light")}
              onClick={() => setPage(key)}
            >
              {label}
            </button>
          ))}
          <button className="btn btn-sm btn-warning" onClick={onLogout}>
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
}
