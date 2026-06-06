import type { LucideIcon } from "lucide-react";

export function StatCard({
  label, value, delta, icon: Icon, tone = "emerald",
}: { label: string; value: string; delta?: string; icon: LucideIcon; tone?: "emerald"|"sky"|"amber"|"rose" }) {
  const toneMap = {
    emerald: "text-emerald bg-emerald/10",
    sky: "text-sky-300 bg-sky-400/10",
    amber: "text-amber-300 bg-amber-400/10",
    rose: "text-rose-300 bg-rose-400/10",
  } as const;
  return (
    <div className="glass rounded-xl p-5 relative overflow-hidden group">
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-emerald/5 blur-2xl group-hover:bg-emerald/10 transition" />
      <div className="flex items-start justify-between relative">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
          {delta && <p className="mt-1 text-xs text-emerald">{delta}</p>}
        </div>
        <div className={`p-2.5 rounded-lg ${toneMap[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
