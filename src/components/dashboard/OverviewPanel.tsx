import { StatCard } from "./StatCard";
import { Activity, Database, ShoppingCart, Users, Server, Globe } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, LineChart, Line, BarChart, Bar } from "recharts";
import { orders, payments, customers, inventory } from "@/lib/mock-data";

const tooltipStyle = { background: "rgba(20,28,40,0.95)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 12 };

const traffic = Array.from({ length: 24 }, (_, i) => ({
  h: `${i}:00`,
  rps: Math.round(400 + Math.sin(i / 3) * 180 + Math.random() * 120),
  cpu: Math.round(28 + Math.sin(i / 4) * 14 + Math.random() * 6),
}));

const revenue = [
  { m: "Jan", USD: 184, EUR: 102, GBP: 76 },
  { m: "Feb", USD: 210, EUR: 118, GBP: 81 },
  { m: "Mar", USD: 246, EUR: 134, GBP: 92 },
  { m: "Apr", USD: 268, EUR: 142, GBP: 88 },
  { m: "May", USD: 304, EUR: 158, GBP: 104 },
  { m: "Jun", USD: 342, EUR: 176, GBP: 121 },
];

export function OverviewPanel() {
  const totalRevenue = payments.filter(p => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
  const activeOrders = orders.filter(o => ["Pending","Processing","Shipped"].includes(o.status)).length;
  const totalStock = inventory.reduce((s, i) => s + i.quantity, 0);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Paid Revenue (multi-FX)" value={`$${(totalRevenue/1000).toFixed(1)}K`} delta="↑ 18.4% vs last mo" icon={Activity} />
        <StatCard label="Active Orders" value={String(activeOrders)} delta="6 shipping today" icon={ShoppingCart} tone="sky" />
        <StatCard label="Distributors" value={String(customers.length)} delta="2 Platinum tier" icon={Users} tone="amber" />
        <StatCard label="Units in Warehouses" value={totalStock.toLocaleString()} delta="3 sites · 8 SKUs" icon={Database} tone="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="glass rounded-2xl p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Nginx Gateway · Requests / sec</h3>
              <p className="text-xs text-muted-foreground">Round-robin across 2 EC2 backend nodes · last 24h</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-md bg-emerald/15 text-emerald border border-emerald/30">Live</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={traffic}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.17 158)" stopOpacity={0.6}/>
                    <stop offset="100%" stopColor="oklch(0.72 0.17 158)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="h" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area dataKey="rps" stroke="oklch(0.72 0.17 158)" fill="url(#g1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold mb-1">Cluster Health</h3>
          <p className="text-xs text-muted-foreground mb-4">Private subnet 10.0.2.0/24</p>
          {[
            { name: "Node 1 · ERP backend", ip: "10.0.2.15:3000", cpu: 42, icon: Server },
            { name: "Node 2 · WMS backend", ip: "10.0.2.24:3000", cpu: 38, icon: Server },
            { name: "Render PG (SSL)", ip: "db.render.com:5432", cpu: 24, icon: Database },
            { name: "Internet Gateway", ip: "igw-0a7b… eu-central-1", cpu: 12, icon: Globe },
          ].map((n) => (
            <div key={n.name} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0">
              <div className="p-2 rounded-md bg-white/5"><n.icon className="h-4 w-4 text-emerald" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{n.name}</p>
                <p className="text-[11px] text-muted-foreground font-mono">{n.ip}</p>
              </div>
              <div className="w-20">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald to-sky-400" style={{ width: `${n.cpu}%` }} />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 text-right">{n.cpu}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold mb-1">Multi-currency Revenue (000s)</h3>
          <p className="text-xs text-muted-foreground mb-4">Settled wholesale invoices by month</p>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={revenue}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="m" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="USD" stackId="a" fill="oklch(0.72 0.17 158)" radius={[0,0,0,0]} />
                <Bar dataKey="EUR" stackId="a" fill="oklch(0.62 0.14 220)" />
                <Bar dataKey="GBP" stackId="a" fill="oklch(0.78 0.14 80)" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold mb-1">Response Time & CPU (p95)</h3>
          <p className="text-xs text-muted-foreground mb-4">Reverse proxy → backend cluster</p>
          <div className="h-56">
            <ResponsiveContainer>
              <LineChart data={traffic}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="h" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line dataKey="cpu" stroke="oklch(0.78 0.14 80)" strokeWidth={2} dot={false} />
                <Line dataKey="rps" stroke="oklch(0.72 0.17 158)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
