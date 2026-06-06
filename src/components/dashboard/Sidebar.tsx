import { LayoutDashboard, Users, ShoppingCart, Warehouse, Network, GitBranch, Cloud } from "lucide-react";

export type TabId = "overview" | "crm" | "erp" | "wms" | "topology" | "cicd";

const items: { id: TabId; label: string; icon: typeof Users; group?: string }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, group: "PLATFORM" },
  { id: "crm", label: "CRM · Customers", icon: Users, group: "MODULES" },
  { id: "erp", label: "ERP · Orders & Payments", icon: ShoppingCart },
  { id: "wms", label: "WMS · Warehouses", icon: Warehouse },
  { id: "topology", label: "Cloud Topology", icon: Network, group: "INFRASTRUCTURE" },
  { id: "cicd", label: "CI/CD & Load Sim", icon: GitBranch },
];

export function Sidebar({ active, onChange }: { active: TabId; onChange: (id: TabId) => void }) {
  return (
    <aside className="w-64 shrink-0 glass-strong rounded-2xl p-4 flex flex-col gap-1 h-[calc(100vh-2rem)] sticky top-4">
      <div className="flex items-center gap-2.5 px-2 py-3 mb-2">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald to-emerald/40 grid place-items-center glow-emerald">
          <Cloud className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">StuffuShop</p>
          <p className="text-[10px] text-muted-foreground tracking-widest">CLOUD ENTERPRISE</p>
        </div>
      </div>
      {items.map((it) => (
        <div key={it.id}>
          {it.group && <p className="px-3 mt-3 mb-1 text-[10px] tracking-[0.18em] text-muted-foreground">{it.group}</p>}
          <button
            onClick={() => onChange(it.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition relative
              ${active === it.id
                ? "bg-emerald/15 text-emerald border border-emerald/30"
                : "text-foreground/80 hover:bg-white/5 border border-transparent"}`}
          >
            <it.icon className="h-4 w-4" />
            <span className="font-medium">{it.label}</span>
            {active === it.id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald animate-pulse-dot" />}
          </button>
        </div>
      ))}
      <div className="mt-auto glass rounded-xl p-3 text-xs">
        <div className="flex items-center gap-2 text-emerald">
          <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-dot" />
          All systems operational
        </div>
        <p className="mt-1 text-muted-foreground">Render PG · SSL tunnel active</p>
      </div>
    </aside>
  );
}
