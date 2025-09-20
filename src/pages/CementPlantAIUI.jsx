import React, { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Factory, Truck, Wrench, Package, LineChart as LineIcon, Boxes, Activity, AlertTriangle, PackageCheck } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

// --- demo data (replace with live API later) ---
const kpiData = {
  productionToday: 1820000,
  targetToday: 1900000,
  rejectionPct: 1.2,
  downtimeEvents: 3,
  shipments: 42,
};

const prodTrend = [
  { d: "Mon", bags: 1.6 },
  { d: "Tue", bags: 1.7 },
  { d: "Wed", bags: 1.5 },
  { d: "Thu", bags: 1.9 },
  { d: "Fri", bags: 1.8 },
  { d: "Sat", bags: 2.0 },
  { d: "Sun", bags: 1.82 },
];

const rejectByLine = [
  { line: "Extrusion-1", pct: 0.8 },
  { line: "Loom-3", pct: 1.5 },
  { line: "Lamination-2", pct: 1.1 },
  { line: "Printing-1", pct: 0.9 },
  { line: "Cut/Seal-4", pct: 1.7 },
];

function KPI({ icon: Icon, label, value, sub }) {
  return (
    <Card className="bg-card border shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardDescription>{label}</CardDescription>
            <CardTitle className="text-2xl mt-1">{value}</CardTitle>
            {sub && <p className="text-sm text-muted-foreground mt-1">{sub}</p>}
          </div>
          <div className="p-3 rounded-xl bg-white/5 border">
            <Icon className="w-6 h-6 text-cyan-400" />
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}

export default function CementPlantAIUI() {
  const prodDelta = useMemo(
    () => ((kpiData.productionToday - kpiData.targetToday) / kpiData.targetToday) * 100,
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 to-gray-900 text-foreground p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400">AI Cement Plant Platform</h1>
          <p className="text-muted-foreground text-sm">Single source of truth for production, quality, inventory, maintenance, and logistics.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl">
            <Brain className="w-5 h-5 mr-2" /> AI Copilot
          </Button>
          <Button className="rounded-xl">Create Job</Button>
        </div>
      </header>

      {/* KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPI
          icon={Activity}
          label="Production (Today)"
          value={`${(kpiData.productionToday / 1_000_000).toFixed(2)} M bags`}
          sub={`Target ${(kpiData.targetToday / 1_000_000).toFixed(2)}M • ${prodDelta.toFixed(1)}% vs target`}
        />
        <KPI icon={AlertTriangle} label="Rejection Rate" value={`${kpiData.rejectionPct}%`} sub="Goal ≤ 1.0%" />
        <KPI icon={Wrench} label="Downtime Events" value={`${kpiData.downtimeEvents}`} sub="Last 24h" />
        <KPI icon={PackageCheck} label="Shipments Dispatched" value={`${kpiData.shipments}`} sub="Today" />
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <LineIcon className="w-6 h-6 text-cyan-400" />
              <div>
                <CardTitle>Production vs Trend</CardTitle>
                <CardDescription>Mega-bags (M) over the last 7 days</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={prodTrend} margin={{ left: 8, right: 8, top: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="d" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ background: "#0b1220", border: "1px solid #374151" }} />
                  <Area type="monotone" dataKey="bags" fill="#22d3ee33" stroke="#22d3ee" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-rose-400" />
              <div>
                <CardTitle>Rejection by Line</CardTitle>
                <CardDescription>Percent defective per process line</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rejectByLine} margin={{ left: 8, right: 8, top: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="line" stroke="#9ca3af" interval={0} angle={-15} height={60} />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ background: "#0b1220", border: "1px solid #374151" }} />
                  <Bar dataKey="pct" fill="#f43f5e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Production & Planning */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Factory className="w-6 h-6 text-cyan-400" />
              <div>
                <CardTitle>Production & Planning</CardTitle>
                <CardDescription>AI scheduling, forecasting & OEE</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Board</Button>
          </CardContent>
        </Card>

        {/* Quality Control */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <LineIcon className="w-6 h-6 text-green-400" />
              <div>
                <CardTitle>Quality Control</CardTitle>
                <CardDescription>AI vision & predictive QC</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">QC Wall</Button>
          </CardContent>
        </Card>

        {/* Inventory & Materials */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Boxes className="w-6 h-6 text-yellow-400" />
              <div>
                <CardTitle>Inventory & Materials</CardTitle>
                <CardDescription>Stock, lots & AI reorder</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Open Inventory</Button>
          </CardContent>
        </Card>

        {/* Traceability & Packaging */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Package className="w-6 h-6 text-indigo-400" />
              <div>
                <CardTitle>Traceability & Packaging</CardTitle>
                <CardDescription>QR pallets, bundles, labels</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Trace Now</Button>
          </CardContent>
        </Card>

        {/* Maintenance & Downtime */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Wrench className="w-6 h-6 text-red-400" />
              <div>
                <CardTitle>Maintenance & Downtime</CardTitle>
                <CardDescription>Logbook & predictive CM</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Logbook</Button>
          </CardContent>
        </Card>

        {/* Shipments & Logistics */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Truck className="w-6 h-6 text-orange-400" />
              <div>
                <CardTitle>Shipments & Logistics</CardTitle>
                <CardDescription>Dispatch planning & POD</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Dispatch Center</Button>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Footer */}
      <Card className="mt-10">
        <CardHeader className="pb-2">
          <CardTitle className="text-cyan-400">AI Insights</CardTitle>
          <CardDescription>Automated summary of plant performance</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Yesterday: 1.82M bags produced, 1.2% rejection rate, 3 downtime events. Energy spike in Extrusion Line 2. Suggested action: inspect heater band and PID tuning.</p>
        </CardContent>
      </Card>
    </div>
  );
}
