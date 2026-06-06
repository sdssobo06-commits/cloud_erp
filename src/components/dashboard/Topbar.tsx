import { Search, Bell, Settings } from "lucide-react";

export function Topbar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="glass rounded-lg flex items-center gap-2 px-3 py-2 w-72">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search orders, SKUs, customers…" className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground" />
          <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-muted-foreground">⌘K</kbd>
        </div>
        <button className="glass rounded-lg p-2.5 hover:bg-white/10"><Bell className="h-4 w-4" /></button>
        <button className="glass rounded-lg p-2.5 hover:bg-white/10"><Settings className="h-4 w-4" /></button>
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald to-sky-400 grid place-items-center text-xs font-semibold text-primary-foreground">SA</div>
      </div>
    </div>
  );
}
