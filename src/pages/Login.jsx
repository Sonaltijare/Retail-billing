import { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (user === "admin" && pass === "admin123") {
      localStorage.setItem("auth", "1");
      onLogin();
    } else {
      setError("Wrong username or password. Try admin / admin123.");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 400, marginTop: "12vh" }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h3 className="mb-1">Retail Billing</h3>
          <p className="text-muted">Log in to start billing.</p>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={submit}>
            <input className="form-control mb-3" placeholder="Username" value={user} onChange={(e) => setUser(e.target.value)} />
            <input className="form-control mb-3" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
            <button className="btn btn-primary w-100">Log in</button>
          </form>
        </div>
      </div>
    </div>
  );
}
