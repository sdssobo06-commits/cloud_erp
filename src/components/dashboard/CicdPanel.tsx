import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Loader2, GitCommit, Package, Upload, Server, Play, Pause } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const steps = [
  { id: 1, name: "Checkout & Lint & Test", icon: GitCommit, dur: 18 },
  { id: 2, name: "Build Docker Image", icon: Package, dur: 36 },
  { id: 3, name: "Push to AWS ECR Registry", icon: Upload, dur: 12 },
  { id: 4, name: "Deploy to EC2 via SSH (Nginx reload)", icon: Server, dur: 22 },
];

const tooltipStyle = { background: "rgba(20,28,40,0.95)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 12 };

export function CicdPanel() {
  const [running, setRunning] = useState(false);
  const [stage, setStage] = useState(-1);
  const [load, setLoad] = useState(1); // multiplier
  const [data, setData] = useState(() => seed(1));

  useEffect(() => {
    const t = setInterval(() => {
      setData(prev => {
        const next = [...prev.slice(1), tick(prev.length, load)];
        return next.map((d, i) => ({ ...d, t: i }));
      });
    }, 900);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    if (!running) return;
    setStage(0);
    let i = 0;
    const advance = () => {
      i++;
      if (i >= steps.length) { setRunning(false); return; }
      setStage(i);
      setTimeout(advance, steps[i].dur * 100);
    };
    const id = setTimeout(advance, steps[0].dur * 100);
    return () => clearTimeout(id);
  }, [running]);

  return (
    <div className="space-y-4">
      <div className="glass-strong rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">GitHub Actions · Cloud Platform CI/CD Pipeline</h3>
            <p className="text-xs text-muted-foreground font-mono">.github/workflows/deploy.yml · branch: main</p>
          </div>
          <button onClick={() => setRunning(true)} disabled={running}
            className="rounded-lg bg-emerald text-primary-foreground px-3 py-2 text-sm font-medium flex items-center gap-1.5 disabled:opacity-50">
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {running ? "Pipeline running…" : "Trigger deployment"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {steps.map((s, i) => {
            const state = stage < 0 ? "idle" : i < stage ? "done" : i === stage ? "active" : "queued";
            return (
              <div key={s.id} className={`glass rounded-xl p-4 border ${state === "active" ? "border-emerald/60 glow-emerald" : "border-white/10"}`}>
                <div className="flex items-center gap-2">
                  {state === "done" && <CheckCircle2 className="h-4 w-4 text-emerald" />}
                  {state === "active" && <Loader2 className="h-4 w-4 text-emerald animate-spin" />}
                  {(state === "queued" || state === "idle") && <Circle className="h-4 w-4 text-muted-foreground" />}
                  <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Step {s.id}</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <s.icon className="h-4 w-4 text-emerald" />
                  <p className="text-sm font-medium">{s.name}</p>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">~{s.dur}s</p>
                <div className="h-1 rounded-full bg-white/10 mt-3 overflow-hidden">
                  <div className={`h-full bg-gradient-to-r from-emerald to-sky-400 transition-all duration-500`}
                    style={{ width: state === "done" ? "100%" : state === "active" ? "60%" : "0%" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="glass-strong rounded-2xl p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-semibold">High-Load Simulator · Nginx Round Robin</h3>
              <p className="text-xs text-muted-foreground">Simulated peak wholesale ordering — requests split across Node 1 / Node 2</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setLoad(l => Math.max(1, l - 1))} className="glass rounded-lg p-2"><Pause className="h-3.5 w-3.5" /></button>
              <span className="text-xs font-mono w-20 text-center">×{load.toFixed(1)} load</span>
              <button onClick={() => setLoad(l => Math.min(8, l + 1))} className="glass rounded-lg p-2"><Play className="h-3.5 w-3.5" /></button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="node1" name="EC2 Node 1 (ERP) rps" stroke="oklch(0.72 0.17 158)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="node2" name="EC2 Node 2 (WMS) rps" stroke="oklch(0.70 0.14 220)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="total" name="Gateway total rps" stroke="oklch(0.85 0.14 80)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-5">
          <h3 className="font-semibold mb-3">Deployment History</h3>
          {[
            { sha: "a3f9c12", msg: "feat(erp): multi-FX invoice rounding", time: "12m ago", ok: true },
            { sha: "9b21de4", msg: "fix(wms): bin coord parser", time: "1h ago", ok: true },
            { sha: "77ee004", msg: "chore: bump nginx upstream weights", time: "3h ago", ok: true },
            { sha: "210ab98", msg: "feat(crm): tiered pricing rules", time: "yesterday", ok: false },
          ].map(d => (
            <div key={d.sha} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0">
              <div className={`h-2 w-2 rounded-full ${d.ok ? "bg-emerald" : "bg-rose-400"}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{d.msg}</p>
                <p className="text-[11px] text-muted-foreground font-mono">{d.sha} · {d.time}</p>
              </div>
              <span className={`text-[10px] px-2 py-1 rounded border ${d.ok ? "bg-emerald/10 text-emerald border-emerald/30" : "bg-rose-400/10 text-rose-300 border-rose-400/30"}`}>
                {d.ok ? "deployed" : "rolled back"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function seed(load: number) {
  return Array.from({ length: 30 }, (_, t) => tick(t, load));
}
function tick(t: number, load: number) {
  const base = 220 * load + Math.sin(t / 2) * 60 * load + Math.random() * 80;
  const n1 = base / 2 + (Math.random() - 0.5) * 30;
  const n2 = base / 2 + (Math.random() - 0.5) * 30;
  return { t, node1: Math.max(0, Math.round(n1)), node2: Math.max(0, Math.round(n2)), total: Math.round(n1 + n2) };
}
