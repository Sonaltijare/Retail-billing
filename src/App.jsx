


import { useState } from "react";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import Billing from "./pages/Billing.jsx";
import Invoice from "./pages/Invoice.jsx";
import History from "./pages/History.jsx";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("auth") === "1"
  );

  const [invoice, setInvoice] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const page = location.pathname.replace("/", "") || "dashboard";

  const setPage = (newPage) => {
    navigate(newPage === "dashboard" ? "/" : `/${newPage}`);
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setLoggedIn(false);
    navigate("/");
  };

  const showInvoice = (bill) => {
    setInvoice(bill);
    navigate("/invoice");
  };

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <>
      <Navbar page={page} setPage={setPage} onLogout={logout} />

      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route
            path="/billing"
            element={<Billing onBill={showInvoice} />}
          />
          <Route
            path="/history"
            element={<History onView={showInvoice} />}
          />
          <Route
            path="/invoice"
            element={
              invoice ? (
                <Invoice
                  bill={invoice}
                  onNew={() => navigate("/billing")}
                />
              ) : (
                <Navigate to="/history" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  );
}
