import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sidebar, type TabId } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { OverviewPanel } from "@/components/dashboard/OverviewPanel";
import { CrmPanel } from "@/components/dashboard/CrmPanel";
import { ErpPanel } from "@/components/dashboard/ErpPanel";
import { WmsPanel } from "@/components/dashboard/WmsPanel";
import { TopologyPanel } from "@/components/dashboard/TopologyPanel";
import { CicdPanel } from "@/components/dashboard/CicdPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StuffuShop · Cloud Enterprise Platform" },
      { name: "description", content: "Integrated ERP, CRM and WMS for wholesale ready-made clothing — running on an AWS cloud topology with Nginx reverse proxy and Render PostgreSQL." },
      { property: "og:title", content: "StuffuShop · Cloud Enterprise Platform" },
      { property: "og:description", content: "ERP · CRM · WMS unified on a modern AWS cloud network." },
    ],
  }),
  component: Index,
});

const meta: Record<TabId, { title: string; subtitle: string }> = {
  overview: { title: "Platform Overview", subtitle: "Live metrics across ERP · CRM · WMS modules" },
  crm: { title: "CRM · Wholesale Distributors", subtitle: "Tiered accounts, interaction logs and pipeline" },
  erp: { title: "ERP · Orders & Multi-FX Billing", subtitle: "Wholesale order lifecycle and settlements" },
  wms: { title: "WMS · Warehouses & Inventory", subtitle: "Multi-site stock with bin-coordinate tracking" },
  topology: { title: "AWS Cloud Topology", subtitle: "VPC, Nginx reverse proxy and Render PostgreSQL" },
  cicd: { title: "CI/CD & High-Load Simulator", subtitle: "GitHub Actions pipeline and traffic balancing" },
};

function Index() {
  const [tab, setTab] = useState<TabId>("overview");
  return (
    <div className="min-h-screen p-4 flex gap-4">
      <Sidebar active={tab} onChange={setTab} />
      <main className="flex-1 min-w-0">
        <Topbar title={meta[tab].title} subtitle={meta[tab].subtitle} />
        {tab === "overview" && <OverviewPanel />}
        {tab === "crm" && <CrmPanel />}
        {tab === "erp" && <ErpPanel />}
        {tab === "wms" && <WmsPanel />}
        {tab === "topology" && <TopologyPanel />}
        {tab === "cicd" && <CicdPanel />}
      </main>
    </div>
  );
}
