import { Globe, Shield, Server, Database, Cloud } from "lucide-react";

export function TopologyPanel() {
  return (
    <div className="space-y-4">
      <div className="glass-strong rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="font-semibold">AWS Cloud Networking Topology</h3>
            <p className="text-xs text-muted-foreground">eu-central-1 · VPC 10.0.0.0/16 · Render PG over SSL</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded bg-emerald/15 text-emerald border border-emerald/30">All tunnels healthy</span>
          </div>
        </div>

        <div className="relative w-full aspect-[16/9] rounded-xl bg-gradient-to-br from-navy/40 to-black/30 border border-white/10 overflow-hidden mt-4">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="line" x1="0" x2="1">
                <stop offset="0" stopColor="oklch(0.72 0.17 158)" />
                <stop offset="1" stopColor="oklch(0.65 0.14 220)" />
              </linearGradient>
            </defs>
            {/* VPC boundary */}
            <rect x="180" y="80" width="640" height="400" rx="14" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="6 4" />
            <text x="200" y="105" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="ui-monospace">VPC · 10.0.0.0/16 · eu-central-1</text>
            {/* Public subnet */}
            <rect x="210" y="140" width="280" height="160" rx="10" fill="oklch(0.65 0.14 220 / 0.08)" stroke="oklch(0.65 0.14 220 / 0.4)" />
            <text x="225" y="160" fill="oklch(0.78 0.10 220)" fontSize="10" fontFamily="ui-monospace">PUBLIC SUBNET · 10.0.1.0/24</text>
            {/* Private subnet */}
            <rect x="510" y="140" width="290" height="320" rx="10" fill="oklch(0.72 0.17 158 / 0.08)" stroke="oklch(0.72 0.17 158 / 0.4)" />
            <text x="525" y="160" fill="oklch(0.85 0.10 158)" fontSize="10" fontFamily="ui-monospace">PRIVATE SUBNET · 10.0.2.0/24</text>

            {/* connections */}
            <path d="M80 280 L210 220" stroke="url(#line)" strokeWidth="2" fill="none" className="animate-flow" />
            <path d="M490 220 L510 220" stroke="url(#line)" strokeWidth="2" fill="none" className="animate-flow" />
            <path d="M490 220 C540 220 540 300 510 300" stroke="url(#line)" strokeWidth="2" fill="none" className="animate-flow" />
            <path d="M490 220 C540 220 540 380 510 380" stroke="url(#line)" strokeWidth="2" fill="none" className="animate-flow" />
            <path d="M800 340 L920 340" stroke="url(#line)" strokeWidth="2" fill="none" strokeDasharray="3 3" className="animate-flow" />
          </svg>

          {/* Internet Gateway */}
          <Node x="2%" y="46%" icon={Globe} title="Internet Gateway" subtitle="igw-0a7b · 0.0.0.0/0" color="sky" />
          {/* Nginx LB */}
          <Node x="24%" y="33%" icon={Shield} title="Nginx Reverse Proxy" subtitle="SSL term · Round Robin" color="emerald" badge="t3.medium" />
          {/* Backend nodes */}
          <Node x="58%" y="48%" icon={Server} title="EC2 Node 1 · ERP" subtitle="10.0.2.15:3000 · weight 3" color="emerald" />
          <Node x="58%" y="66%" icon={Server} title="EC2 Node 2 · WMS" subtitle="10.0.2.24:3000 · weight 3" color="emerald" />
          {/* Render PG */}
          <Node x="86%" y="58%" icon={Database} title="Render PostgreSQL" subtitle="SSL tunnel · 5432" color="violet" />

          <div className="absolute bottom-3 left-3 text-[10px] font-mono text-muted-foreground glass rounded px-2 py-1">
            ⏵ HTTPS 443 → Nginx → upstream clothing_app_cluster
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { t: "Ingress (TLS 1.3)", v: "1.42 Gbps", d: "Lets Encrypt · auto-renew", icon: Shield },
          { t: "Inter-AZ latency", v: "0.84 ms", d: "private subnet ↔ Render", icon: Cloud },
          { t: "Active connections", v: "12,489", d: "keepalive 32 · pool warm", icon: Server },
        ].map(s => (
          <div key={s.t} className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald/10 text-emerald"><s.icon className="h-5 w-5" /></div>
            <div>
              <p className="text-xs text-muted-foreground">{s.t}</p>
              <p className="text-lg font-semibold">{s.v}</p>
              <p className="text-[11px] text-muted-foreground">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Node({ x, y, icon: Icon, title, subtitle, color, badge }:
  { x: string; y: string; icon: any; title: string; subtitle: string; color: "emerald"|"sky"|"violet"; badge?: string }) {
  const palette = {
    emerald: "bg-emerald/15 text-emerald border-emerald/40",
    sky: "bg-sky-400/15 text-sky-300 border-sky-400/40",
    violet: "bg-violet-400/15 text-violet-300 border-violet-400/40",
  }[color];
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      <div className={`glass-strong rounded-xl px-3 py-2.5 flex items-center gap-2.5 min-w-[180px] border ${palette}`}>
        <div className={`p-1.5 rounded-md ${palette}`}><Icon className="h-4 w-4" /></div>
        <div>
          <p className="text-xs font-semibold leading-tight text-foreground">{title}</p>
          <p className="text-[10px] text-muted-foreground font-mono">{subtitle}</p>
        </div>
      </div>
      {badge && <p className="text-[9px] mt-1 font-mono text-muted-foreground text-center">{badge}</p>}
    </div>
  );
}
