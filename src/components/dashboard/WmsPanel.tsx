import { useState } from "react";
import { products, inventory, warehouses } from "@/lib/mock-data";
import { Package, MapPin } from "lucide-react";

export function WmsPanel() {
  const [wh, setWh] = useState<string>("All");
  const [q, setQ] = useState("");
  const prodMap = Object.fromEntries(products.map(p => [p.id, p]));
  const filtered = inventory.filter(i => (wh === "All" || i.warehouse_id === wh) &&
    (q === "" || prodMap[i.product_id]?.sku.toLowerCase().includes(q.toLowerCase()) || prodMap[i.product_id]?.name.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {warehouses.map(w => {
          const items = inventory.filter(i => i.warehouse_id === w);
          const total = items.reduce((s,i) => s + i.quantity, 0);
          return (
            <button key={w} onClick={() => setWh(wh === w ? "All" : w)}
              className={`glass rounded-xl p-4 text-left transition ${wh === w ? "ring-1 ring-emerald" : ""}`}>
              <div className="flex items-center gap-2 text-emerald text-xs"><MapPin className="h-3.5 w-3.5" />{w}</div>
              <p className="text-2xl font-semibold mt-1">{total.toLocaleString()}</p>
              <p className="text-[11px] text-muted-foreground">{items.length} SKUs · auto-replenish on</p>
            </button>
          );
        })}
      </div>

      <div className="glass-strong rounded-2xl p-5">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h3 className="font-semibold mr-auto">wms_inventory ⋈ wms_products</h3>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search SKU or name" className="glass rounded-lg px-3 py-2 text-sm outline-none w-64" />
          <select value={wh} onChange={e => setWh(e.target.value)} className="glass rounded-lg px-3 py-2 text-sm outline-none">
            {["All", ...warehouses].map(w => <option key={w} className="bg-card">{w}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-white/10">
                <th className="py-2.5 px-2">SKU</th><th className="px-2">Product</th><th className="px-2">Spec</th>
                <th className="px-2">Warehouse</th><th className="px-2">Bin coord.</th><th className="px-2">Updated</th>
                <th className="px-2 text-right">Qty</th><th className="px-2 text-right">Wholesale</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(i => {
                const p = prodMap[i.product_id];
                const low = i.quantity < 500;
                return (
                  <tr key={i.id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-3 px-2 font-mono text-xs text-emerald">{p?.sku}</td>
                    <td className="px-2">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-md bg-gradient-to-br from-emerald/30 to-sky-400/20 grid place-items-center"><Package className="h-4 w-4 text-emerald" /></div>
                        <div>
                          <div className="font-medium">{p?.name}</div>
                          <div className="text-[11px] text-muted-foreground">{p?.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 text-xs">{p?.size} · <span className="text-muted-foreground">{p?.color}</span></td>
                    <td className="px-2 font-mono text-xs">{i.warehouse_id}</td>
                    <td className="px-2 font-mono text-xs text-sky-300">{i.shelf_location}</td>
                    <td className="px-2 text-muted-foreground text-xs">{i.last_updated}</td>
                    <td className="px-2 text-right font-semibold">
                      <span className={low ? "text-amber-300" : ""}>{i.quantity.toLocaleString()}</span>
                    </td>
                    <td className="px-2 text-right">${p?.wholesale_price.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
