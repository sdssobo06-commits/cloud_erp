import { useState } from "react";
import { customers as initial, type Customer } from "@/lib/mock-data";
import { Plus, Mail, Phone, Trash2, Pencil } from "lucide-react";

const tierStyle: Record<Customer["tier"], string> = {
  Platinum: "bg-emerald/15 text-emerald border-emerald/30",
  Gold: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  Silver: "bg-slate-400/15 text-slate-300 border-slate-400/30",
  Bronze: "bg-orange-400/15 text-orange-300 border-orange-400/30",
};

export function CrmPanel() {
  const [rows, setRows] = useState<Customer[]>(initial);
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<string>("All");

  const filtered = rows.filter(c =>
    (tier === "All" || c.tier === tier) &&
    (c.name.toLowerCase().includes(q.toLowerCase()) || c.company_name.toLowerCase().includes(q.toLowerCase()))
  );

  const addMock = () => {
    const id = Math.max(...rows.map(r => r.id)) + 1;
    setRows([...rows, { id, name: "New Distributor", email: "new@distributor.io", phone: "+1 000 000 0000", company_name: "Pending Co", tier: "Bronze", created_at: new Date().toISOString().slice(0,10) }]);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(["Platinum","Gold","Silver","Bronze"] as const).map(t => {
          const count = rows.filter(r => r.tier === t).length;
          return (
            <div key={t} className="glass rounded-xl p-4">
              <p className="text-xs text-muted-foreground tracking-widest uppercase">{t}</p>
              <p className="text-2xl font-semibold mt-1">{count}</p>
              <p className="text-[11px] text-muted-foreground">distributors</p>
            </div>
          );
        })}
      </div>

      <div className="glass-strong rounded-2xl p-5">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h3 className="font-semibold mr-auto">crm_customers</h3>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name or company" className="glass rounded-lg px-3 py-2 text-sm outline-none w-64" />
          <select value={tier} onChange={e => setTier(e.target.value)} className="glass rounded-lg px-3 py-2 text-sm outline-none">
            {["All","Platinum","Gold","Silver","Bronze"].map(t => <option key={t} value={t} className="bg-card">{t}</option>)}
          </select>
          <button onClick={addMock} className="rounded-lg bg-emerald text-primary-foreground px-3 py-2 text-sm font-medium flex items-center gap-1.5 hover:opacity-90">
            <Plus className="h-4 w-4" />Add Distributor
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-white/10">
                <th className="py-2.5 px-2">ID</th><th className="px-2">Name</th><th className="px-2">Company</th>
                <th className="px-2">Contact</th><th className="px-2">Tier</th><th className="px-2">Since</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-3 px-2 font-mono text-xs text-muted-foreground">#{c.id}</td>
                  <td className="px-2 font-medium">{c.name}</td>
                  <td className="px-2 text-muted-foreground">{c.company_name}</td>
                  <td className="px-2">
                    <div className="flex items-center gap-1 text-xs"><Mail className="h-3 w-3" />{c.email}</div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground"><Phone className="h-3 w-3" />{c.phone}</div>
                  </td>
                  <td className="px-2"><span className={`text-[10px] px-2 py-1 rounded-md border ${tierStyle[c.tier]}`}>{c.tier}</span></td>
                  <td className="px-2 text-muted-foreground text-xs">{c.created_at}</td>
                  <td className="px-2">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded hover:bg-white/10"><Pencil className="h-3.5 w-3.5" /></button>
                      <button onClick={() => setRows(rows.filter(r => r.id !== c.id))} className="p-1.5 rounded hover:bg-destructive/20 text-rose-300"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
