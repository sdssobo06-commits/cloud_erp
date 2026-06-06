import { useState } from "react";
import { orders, payments, customers } from "@/lib/mock-data";

const statusStyle: Record<string,string> = {
  Pending: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  Processing: "bg-sky-400/15 text-sky-300 border-sky-400/30",
  Shipped: "bg-violet-400/15 text-violet-300 border-violet-400/30",
  Delivered: "bg-emerald/15 text-emerald border-emerald/30",
  Cancelled: "bg-rose-400/15 text-rose-300 border-rose-400/30",
  Paid: "bg-emerald/15 text-emerald border-emerald/30",
  Failed: "bg-rose-400/15 text-rose-300 border-rose-400/30",
};

const fxSym = { USD: "$", EUR: "€", GBP: "£" } as const;

export function ErpPanel() {
  const [status, setStatus] = useState("All");
  const filtered = orders.filter(o => status === "All" || o.status === status);
  const custMap = Object.fromEntries(customers.map(c => [c.id, c]));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {["Pending","Processing","Shipped","Delivered","Cancelled"].map(s => {
          const n = orders.filter(o => o.status === s).length;
          return (
            <button key={s} onClick={() => setStatus(s === status ? "All" : s)}
              className={`glass rounded-xl p-3 text-left transition ${status === s ? "ring-1 ring-emerald" : ""}`}>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground">{s}</p>
              <p className="text-2xl font-semibold mt-1">{n}</p>
            </button>
          );
        })}
      </div>

      <div className="glass-strong rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">erp_orders</h3>
            <p className="text-xs text-muted-foreground">Multi-currency wholesale orders · status filter: {status}</p>
          </div>
          <button onClick={() => setStatus("All")} className="text-xs text-emerald hover:underline">Reset filter</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-white/10">
                <th className="py-2.5 px-2">Order</th><th className="px-2">Customer</th><th className="px-2">Date</th>
                <th className="px-2">Status</th><th className="px-2">Ship-to</th><th className="px-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 px-2 font-mono text-xs">#{o.id}</td>
                  <td className="px-2">
                    <div className="font-medium">{custMap[o.customer_id]?.company_name}</div>
                    <div className="text-[11px] text-muted-foreground">{custMap[o.customer_id]?.name}</div>
                  </td>
                  <td className="px-2 text-muted-foreground text-xs">{o.order_date}</td>
                  <td className="px-2"><span className={`text-[10px] px-2 py-1 rounded-md border ${statusStyle[o.status]}`}>{o.status}</span></td>
                  <td className="px-2 text-muted-foreground text-xs">{o.shipping_address}</td>
                  <td className="px-2 text-right font-semibold">{fxSym[o.currency]}{o.total_amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-5">
        <h3 className="font-semibold mb-1">erp_payments</h3>
        <p className="text-xs text-muted-foreground mb-4">Settlements ledger reconciled against orders</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-white/10">
                <th className="py-2.5 px-2">Payment</th><th className="px-2">Order</th><th className="px-2">Date</th>
                <th className="px-2">Method</th><th className="px-2">Status</th><th className="px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 px-2 font-mono text-xs">#{p.id}</td>
                  <td className="px-2 font-mono text-xs">#{p.order_id}</td>
                  <td className="px-2 text-muted-foreground text-xs">{p.payment_date}</td>
                  <td className="px-2">{p.payment_method}</td>
                  <td className="px-2"><span className={`text-[10px] px-2 py-1 rounded-md border ${statusStyle[p.status]}`}>{p.status}</span></td>
                  <td className="px-2 text-right font-semibold">${p.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
