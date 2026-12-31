import { money } from "../context/StoreContext.jsx";

export default function Invoice({ bill, onNew }) {
  return (
    <>
      <div className="receipt">
        <h5 className="text-center mb-0">RETAIL STORE</h5>
        <div className="text-center small">Tax Invoice</div>
        <hr />
        <div className="small">Bill no: {bill.id}</div>
        <div className="small">Date: {bill.date}</div>
        <div className="small">Customer: {bill.customer}</div>
        <hr />
        {bill.items.map((i) => (
          <div key={i.id} className="d-flex justify-content-between small">
            <span>{i.name} x{i.qty}</span>
            <span>{money(i.price * i.qty)}</span>
          </div>
        ))}
        <hr />
        <div className="d-flex justify-content-between"><span>Subtotal</span><span>{money(bill.subtotal)}</span></div>
        <div className="d-flex justify-content-between"><span>GST</span><span>{money(bill.gst)}</span></div>
        <div className="d-flex justify-content-between"><span>Discount ({bill.discountPct}%)</span><span>− {money(bill.discount)}</span></div>
        <hr />
        <div className="d-flex justify-content-between fw-bold fs-5"><span>TOTAL</span><span>{money(bill.total)}</span></div>
        <hr />
        <div className="text-center small">Thank you. Visit again!</div>
      </div>

      <div className="text-center mt-3 no-print">
        <button className="btn btn-primary me-2" onClick={() => window.print()}>Print invoice</button>
        <button className="btn btn-outline-primary" onClick={onNew}>Start new bill</button>
      </div>
    </>
  );
}
