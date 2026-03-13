"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Play,
  AlertTriangle,
  Bot,
  BarChart3,
  FileText,
  Video,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Tag,
  Layers,
  CheckCircle2,
  Search,
  Terminal,
  PlayCircle,
  Users,
  ExternalLink,
  Monitor,
  Globe,
  RefreshCw,
  XCircle,
  Activity,
  Database,
  Shield,
  Wifi,
  WifiOff,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  STEP CONFIG                                                        */
/* ------------------------------------------------------------------ */

const STEPS = [
  { id: "snow-incident", label: "Incident Raised", icon: AlertTriangle, color: "bg-snow-green" },
  { id: "devin-session", label: "Devin Investigates", icon: Bot, color: "bg-devin-purple" },
  { id: "devin-ui-investigate", label: "Devin Opens App UI", icon: Monitor, color: "bg-devin-purple" },
  { id: "sumo-query", label: "Splunk Signals", icon: BarChart3, color: "bg-sumo-orange" },
  { id: "snow-update", label: "ServiceNow Updated", icon: FileText, color: "bg-snow-green" },
  { id: "devin-ui-verify", label: "Devin Verifies UI", icon: Globe, color: "bg-philips-teal" },
  { id: "devin-recording", label: "Video Recorded", icon: Video, color: "bg-red-500" },
  { id: "teams-post", label: "Teams Notified", icon: MessageSquare, color: "bg-teams-purple" },
];

/* ------------------------------------------------------------------ */
/*  TYPING TERMINAL — simple reveal effect                             */
/* ------------------------------------------------------------------ */

function TypingTerminal({
  lines,
  speed = 12,
}: {
  lines: { text: string; color: string }[];
  speed?: number;
}) {
  const [visibleCount, setVisibleCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(0);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= lines.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [lines, speed]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleCount]);

  return (
    <div ref={containerRef} className="p-3 sm:p-4 h-[320px] sm:h-[420px] overflow-y-auto overflow-x-hidden font-mono text-[10px] sm:text-xs leading-relaxed">
      {lines.slice(0, visibleCount).map((l, i) => (
        <div key={i} className={l.color}>{l.text || "\u00A0"}</div>
      ))}
      {visibleCount < lines.length && (
        <span className="inline-block w-2 h-4 bg-green-400 animate-pulse" />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 1 — ServiceNow Incident Form                                 */
/* ------------------------------------------------------------------ */

function SNOWIncidentForm() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
      <div className="bg-[#293e40] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 bg-[#1a2b2d] rounded px-3 py-1 text-xs text-gray-300 font-mono truncate">
          philips.service-now.com/incident.do?sys_id=INC0041892
        </div>
      </div>
      <div className="bg-[#32474a] px-4 py-1.5 flex items-center gap-4 text-xs text-white/70 overflow-x-auto">
        <span className="font-semibold text-white">ServiceNow</span>
        <span>Incident</span>
        <span>CMDB</span>
        <span>Change</span>
        <span className="hidden sm:inline">Knowledge</span>
      </div>
      <div className="bg-gray-50 border-b px-3 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold text-gray-800">INC0041892</h3>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700">P1 — Critical</span>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">New → In Progress</span>
        </div>
        <div className="text-[10px] text-gray-400">Opened: 2025-01-15 14:28:03 UTC</div>
      </div>
      <div className="p-3 sm:p-5 space-y-3 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <Field icon={<Tag size={12} className="text-gray-400" />} label="Number" value="INC0041892" />
          <Field icon={<AlertTriangle size={12} className="text-gray-400" />} label="Priority" value="1 — Critical" bold red />
          <Field icon={<Layers size={12} className="text-gray-400" />} label="Category" value="Application — Telemetry Ingestion" />
          <Field icon={<Clock size={12} className="text-gray-400" />} label="SLA" value="Response: 15m / Resolve: 4h" />
          <Field icon={<Bot size={12} className="text-devin-purple" />} label="Assigned To" value="Devin AI (Automated)" purple />
          <Field icon={<Layers size={12} className="text-gray-400" />} label="Config Item" value="IntelliVue — EMEA Telemetry Service" />
        </div>
        <div className="border-t pt-3 mt-3">
          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-1 block">Short Description</label>
          <div className="bg-gray-50 rounded border px-3 py-2 text-sm text-gray-800">
            IntelliVue telemetry ingestion failure across EMEA region — all patient monitor data streaming operations failing with connection timeout errors
          </div>
        </div>
        <div>
          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-1 block">Description</label>
          <div className="bg-gray-50 rounded border px-3 py-2 text-gray-700 leading-relaxed">
            Multiple hospitals reporting inability to stream patient monitor data. Error logs indicate connection pool exhaustion on EU-WEST-1 IntelliVue telemetry service cluster. Impacting approximately 2,400 connected patient monitors. First reported by hospital ICU staff at 14:25 UTC. Monitoring alerts triggered at 14:28 UTC.
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-start gap-3">
          <Bot size={16} className="text-devin-purple mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-[10px] font-bold text-devin-purple uppercase tracking-wider">Automation Triggered</div>
            <div className="text-xs text-amber-800 mt-0.5">
              ServiceNow Flow Designer has triggered Devin AI for autonomous L3 investigation. Session ID: DEV-9a3f-b721
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon, label, value, bold, red, purple }: {
  icon: React.ReactNode; label: string; value: string; bold?: boolean; red?: boolean; purple?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="flex-shrink-0">{icon}</span>
      <span className="text-gray-400 w-20 sm:w-24 flex-shrink-0 text-[10px] sm:text-xs">{label}:</span>
      <span className={`${bold ? "font-bold" : ""} ${red ? "text-red-600" : purple ? "text-devin-purple font-semibold" : "text-gray-800"}`}>{value}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 2 — Devin Investigation Session                              */
/* ------------------------------------------------------------------ */

const DEVIN_LINES: { text: string; color: string }[] = [
  { text: "$ devin investigate --incident INC0041892 --priority P1", color: "text-green-400 font-semibold" },
  { text: "", color: "" },
  { text: "Loading incident context from ServiceNow...", color: "text-blue-400" },
  { text: "   Incident: IntelliVue telemetry ingestion failure — EMEA region", color: "text-gray-300" },
  { text: "   Priority: P1 Critical | SLA: 4h resolve", color: "text-gray-300" },
  { text: "   CI: intellivue-telemetry-sync-eu-west-1", color: "text-gray-300" },
  { text: "", color: "" },
  { text: "Planning investigation strategy...", color: "text-blue-400 font-semibold" },
  { text: "   → Phase 1: Recent deployment analysis", color: "text-blue-300" },
  { text: "   → Phase 2: Log analysis via Splunk", color: "text-blue-300" },
  { text: "   → Phase 3: Infrastructure & config audit", color: "text-blue-300" },
  { text: "   → Phase 4: Root cause determination", color: "text-blue-300" },
  { text: "", color: "" },
  { text: "Phase 1: Checking deployment history...", color: "text-blue-400 font-semibold" },
  { text: "   Querying GitHub deploy events (last 48h)...", color: "text-gray-300" },
  { text: "   Found 3 deployments:", color: "text-gray-300" },
  { text: "   ├── v2.14.1  2025-01-14 09:15 UTC  ✓ stable", color: "text-gray-400" },
  { text: "   ├── v2.14.2  2025-01-15 08:22 UTC  ✓ stable", color: "text-gray-400" },
  { text: "   └── v2.14.3  2025-01-15 14:28 UTC  ⚠ CORRELATES WITH INCIDENT", color: "text-yellow-400" },
  { text: "", color: "" },
  { text: "   Inspecting v2.14.3 changelog (PR #4718, #4719, #4721)...", color: "text-gray-300" },
  { text: '   PR #4721: "Optimize connection pool for EU region"', color: "text-gray-300" },
  { text: "   ⚠ Changed: max_pool_size: 50 → 5 (SUSPICIOUS)", color: "text-yellow-400" },
  { text: "", color: "" },
  { text: "Phase 2: Querying Splunk...", color: "text-blue-400 font-semibold" },
  { text: "   → _sourceCategory=prod/intellivue-telemetry/eu-west-1", color: "text-blue-300" },
  { text: "   → Timerange: 14:00–14:45 UTC", color: "text-blue-300" },
  { text: "   → 891 errors detected at peak (14:40 UTC)", color: "text-yellow-400" },
  { text: '   → Error: "ConnectionPoolExhausted: max connections (5) reached"', color: "text-red-400" },
  { text: "   → Latency spike: 45ms → 12,400ms at 14:32 UTC", color: "text-yellow-400" },
  { text: "", color: "" },
  { text: "Phase 3: Config audit...", color: "text-blue-400 font-semibold" },
  { text: "   Checking kubernetes config for intellivue-telemetry-sync...", color: "text-gray-300" },
  { text: "   Pod replicas: 6 (expected: 6) ✓", color: "text-gray-400" },
  { text: "   Memory allocation: 4Gi (expected: 4Gi) ✓", color: "text-gray-400" },
  { text: "   Connection pool max: 5 (expected: 50) ✗ MISMATCH", color: "text-red-400" },
  { text: "", color: "" },
  { text: "ROOT CAUSE DETERMINED:", color: "text-green-400 font-semibold" },
  { text: "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "text-amber-400" },
  { text: "   Deploy v2.14.3 (PR #4721) reduced connection pool", color: "text-gray-300" },
  { text: "   max_pool_size from 50 to 5 — a typo in config.", color: "text-gray-300" },
  { text: "   Under normal EU load (~40 concurrent connections),", color: "text-gray-300" },
  { text: "   this caused immediate pool exhaustion and cascading", color: "text-gray-300" },
  { text: "   timeout failures across all sync operations.", color: "text-gray-300" },
  { text: "   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "text-amber-400" },
  { text: "", color: "" },
  { text: "Remediation:", color: "text-blue-400 font-semibold" },
  { text: "   Option A: Rollback to v2.14.2 (immediate)", color: "text-gray-300" },
  { text: "   Option B: Hotfix PR #4721 → set max_pool_size=50", color: "text-gray-300" },
  { text: "   Recommendation: Option A (rollback) for immediate relief", color: "text-gray-300" },
  { text: "", color: "" },
  { text: "✅ Posting RCA to ServiceNow INC0041892...", color: "text-green-400" },
  { text: "✅ Attaching session recording...", color: "text-green-400" },
  { text: "✅ Notifying MS Teams #incident-p1-alerts...", color: "text-green-400" },
  { text: "", color: "" },
  { text: "Investigation complete — Total time: 4m 32s", color: "text-green-400 font-semibold" },
];

function DevinSession() {
  return (
    <div className="rounded-xl border border-gray-800 bg-[#0d1117] shadow-2xl overflow-hidden">
      <div className="bg-[#161b22] px-4 py-2.5 flex items-center gap-3 border-b border-gray-800">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-2 ml-2">
          <Terminal size={12} className="text-devin-purple" />
          <span className="text-xs text-gray-400 font-mono">Devin AI — Session DEV-9a3f-b721</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-red-400 font-medium">REC</span>
        </div>
      </div>
      <TypingTerminal lines={DEVIN_LINES} speed={80} />
      <div className="bg-[#161b22] px-4 py-1.5 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-500">
        <span>Devin AI v3.2.1</span>
        <span>INC0041892 • P1 Critical</span>
        <span>Session: 4m 32s</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 2b — Devin Desktop: Opens App UI (Investigation)             */
/* ------------------------------------------------------------------ */

function DevinDesktopInvestigate() {
  const [browserLoaded, setBrowserLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBrowserLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  const TRIAL_ROWS = [
    { id: "CT-EU-0847", site: "Berlin Charité", status: "SYNC FAILED", time: "14:35 UTC", error: "ConnectionPoolExhausted" },
    { id: "CT-EU-1203", site: "Paris Hôpital Necker", status: "SYNC FAILED", time: "14:34 UTC", error: "ConnectionPoolExhausted" },
    { id: "CT-EU-0519", site: "London Royal Free", status: "SYNC FAILED", time: "14:33 UTC", error: "Timeout after 30000ms" },
    { id: "CT-EU-0982", site: "Amsterdam UMC", status: "SYNC FAILED", time: "14:33 UTC", error: "ConnectionPoolExhausted" },
    { id: "CT-EU-0661", site: "Madrid La Paz", status: "SYNC FAILED", time: "14:32 UTC", error: "Timeout after 30000ms" },
    { id: "CT-EU-0314", site: "Milano San Raffaele", status: "PENDING", time: "14:31 UTC", error: "Queue full" },
  ];

  return (
    <div className="rounded-xl border border-gray-700 bg-[#1a1a2e] shadow-2xl overflow-hidden">
      {/* Devin Desktop chrome — taskbar hint */}
      <div className="bg-[#0f0f1e] px-3 py-1.5 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Monitor size={12} className="text-devin-purple" />
          <span className="text-[10px] text-gray-500 font-mono">Devin Desktop — Remote Browser Session</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-green-400">Connected</span>
        </div>
      </div>

      {/* Browser window inside Devin's desktop */}
      <div className="m-2 sm:m-3 rounded-lg border border-gray-600 bg-white overflow-hidden shadow-lg">
        {/* Browser chrome */}
        <div className="bg-gray-100 px-3 py-2 flex items-center gap-2 border-b">
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white rounded px-3 py-1 text-[10px] sm:text-xs text-gray-500 font-mono border flex items-center gap-2">
            <Shield size={10} className="text-green-600 flex-shrink-0" />
            <span className="truncate">https://intellivue-telemetry.philips.com/admin/sync-dashboard</span>
          </div>
          <RefreshCw size={12} className="text-gray-400" />
        </div>

        {/* App Header */}
        <div className="bg-gradient-to-r from-[#0d2137] to-[#1a3a5c] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-white/20 flex items-center justify-center">
              <Database size={14} className="text-white" />
            </div>
            <div>
              <div className="text-white text-xs font-bold">IntelliVue</div>
              <div className="text-white/50 text-[9px]">Telemetry Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-red-500/20 border border-red-500/40">
              <WifiOff size={10} className="text-red-400" />
              <span className="text-[9px] text-red-300 font-semibold">EU-WEST-1 DEGRADED</span>
            </div>
          </div>
        </div>

        {/* Critical alert banner */}
        <div className={`bg-red-600 px-4 py-2 flex items-center gap-2 transition-opacity duration-500 ${browserLoaded ? "opacity-100" : "opacity-0"}`}>
          <AlertTriangle size={12} className="text-white flex-shrink-0" />
          <span className="text-[10px] sm:text-xs text-white font-semibold">
            CRITICAL: Telemetry ingestion failure — 2,400 connected monitors affected — EMEA region telemetry service unresponsive
          </span>
        </div>

        {/* Dashboard content */}
        <div className="p-3 sm:p-4 space-y-3 bg-gray-50">
          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "Connected Monitors", value: "2,400", sub: "EMEA Region", color: "text-gray-800", bg: "bg-white" },
              { label: "Ingestion Failures", value: "312", sub: "Last 15 min", color: "text-red-600", bg: "bg-red-50 border-red-200" },
              { label: "Avg Latency", value: "12.4s", sub: "↑ 275x normal", color: "text-amber-600", bg: "bg-amber-50 border-amber-200" },
              { label: "Connection Pool", value: "5/5", sub: "EXHAUSTED", color: "text-red-600", bg: "bg-red-50 border-red-200" },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-lg border px-3 py-2`}>
                <div className="text-[9px] text-gray-400 uppercase tracking-wider">{stat.label}</div>
                <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-[9px] text-gray-400">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Trial sync table */}
          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="px-3 py-2 bg-gray-50 border-b flex items-center justify-between">
              <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">Recent Sync Operations</span>
              <span className="text-[9px] text-red-500 font-semibold">6 of 340 shown</span>
            </div>
            <div className="divide-y">
              {TRIAL_ROWS.map((row, i) => (
                <div
                  key={row.id}
                  className={`px-3 py-1.5 flex items-center gap-3 text-[10px] sm:text-xs transition-opacity duration-300 ${browserLoaded ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: `${i * 120 + 400}ms` }}
                >
                  <XCircle size={12} className="text-red-500 flex-shrink-0" />
                  <span className="font-mono text-gray-700 w-20 sm:w-24 flex-shrink-0">{row.id}</span>
                  <span className="text-gray-500 w-28 sm:w-36 truncate flex-shrink-0">{row.site}</span>
                  <span className="text-red-600 font-bold flex-shrink-0">{row.status}</span>
                  <span className="text-gray-400 ml-auto hidden sm:inline">{row.error}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Devin observation bar */}
      <div className="bg-[#0f0f1e] px-3 sm:px-4 py-2.5 border-t border-gray-800 flex items-start gap-3">
        <Bot size={14} className="text-devin-purple mt-0.5 flex-shrink-0" />
        <div className="text-[10px] sm:text-xs leading-relaxed">
          <span className="text-devin-purple font-semibold">Devin: </span>
          <span className="text-gray-400">
            Opened IntelliVue admin dashboard in browser. Confirmed: UI shows 312 ingestion failures across EMEA region.
            Connection pool reads 5/5 (exhausted). Latency spike visible at 12.4s avg. This corroborates the terminal findings — the UI is completely degraded for hospital ICU staff.
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 3 — Splunk Query Results                                  */
/* ------------------------------------------------------------------ */

const BARS = [
  { time: "14:00", count: 2, pct: 0.2 },
  { time: "14:05", count: 3, pct: 0.3 },
  { time: "14:10", count: 2, pct: 0.2 },
  { time: "14:15", count: 4, pct: 0.4 },
  { time: "14:20", count: 5, pct: 0.5 },
  { time: "14:25", count: 12, pct: 1.3 },
  { time: "14:30", count: 47, pct: 5.3 },
  { time: "14:35", count: 312, pct: 35 },
  { time: "14:40", count: 891, pct: 100 },
  { time: "14:45", count: 743, pct: 83 },
];

function SplunkPanel() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
      <div className="bg-[#1a1a2e] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 bg-[#0f0f1e] rounded px-3 py-1 text-xs text-gray-300 font-mono">
          splunk.philips.com/en-US/app/search/Gn4w2kF8...
        </div>
      </div>
      <div className="bg-[#0f0f1e] px-4 py-2 flex items-center gap-3 text-xs text-gray-400 border-b border-gray-800">
        <Search size={12} className="text-sumo-orange" />
        <code className="text-sumo-orange">_sourceCategory=prod/intellivue-telemetry/eu-west-1 | where status_code &gt;= 500</code>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
          <span>Time range: 14:00 – 14:45 UTC, Jan 15 2025</span>
          <span className="text-red-500 font-semibold">891 errors at peak</span>
        </div>
        <div className="space-y-2 mb-6">
          <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-2">Error Count by 5-min Interval</div>
          {BARS.map((bar, i) => (
            <div key={bar.time} className="flex items-center gap-3 text-xs">
              <span className="text-gray-400 w-12 text-right font-mono">{bar.time}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    bar.pct > 50 ? "bg-red-500" : bar.pct > 10 ? "bg-amber-500" : bar.pct > 1 ? "bg-yellow-400" : "bg-green-400"
                  }`}
                  style={{ width: loaded ? `${Math.max(bar.pct, 0.5)}%` : "0%", transitionDelay: `${i * 80}ms` }}
                />
              </div>
              <span className={`w-16 text-right font-mono font-semibold ${bar.pct > 50 ? "text-red-500" : bar.pct > 10 ? "text-amber-500" : "text-gray-500"}`}>
                {bar.count}
              </span>
            </div>
          ))}
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start gap-3">
          <AlertTriangle size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
          <div className="text-xs">
            <div className="font-bold text-red-700">Anomaly Detected — Correlates with Deploy</div>
            <div className="text-red-600 mt-1">
              Error spike begins at 14:30 UTC — 2 minutes after deploy v2.14.3 at 14:28 UTC.
              Error: <code className="bg-red-100 px-1 rounded">ConnectionPoolExhausted: max connections (5) reached</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 4 — ServiceNow Updated with RCA                              */
/* ------------------------------------------------------------------ */

function SNOWUpdated() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
      <div className="bg-[#293e40] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 bg-[#1a2b2d] rounded px-3 py-1 text-xs text-gray-300 font-mono truncate">
          philips.service-now.com/incident.do?sys_id=INC0041892
        </div>
      </div>
      <div className="bg-gray-50 border-b px-3 sm:px-5 py-3 flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-bold text-gray-800">INC0041892</h3>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700">P1</span>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">Analysis Complete</span>
      </div>
      <div className="p-3 sm:p-5 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={12} className="text-green-500" />
            <span className="text-gray-400 w-24">State:</span>
            <span className="text-green-600 font-bold">Analysis Complete</span>
          </div>
          <div className="flex items-center gap-2">
            <Bot size={12} className="text-devin-purple" />
            <span className="text-gray-400 w-24">Updated by:</span>
            <span className="text-devin-purple font-semibold">Devin AI</span>
          </div>
        </div>
        <div>
          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-2 block">
            Work Notes — Root Cause Analysis (posted by Devin AI)
          </label>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-3 text-xs text-gray-700 leading-relaxed">
            <div><span className="font-bold text-gray-900">Root Cause:</span> Connection pool exhaustion in IntelliVue EMEA telemetry service caused by misconfigured <code className="bg-amber-100 px-1 rounded">max_pool_size</code> parameter reduced from 50 to 5 in deploy v2.14.3 (PR #4721).</div>
            <div><span className="font-bold text-gray-900">Evidence:</span> Splunk error spike at 14:30 UTC correlates with deploy at 14:28 UTC. Error: <code className="bg-amber-100 px-1 rounded">ConnectionPoolExhausted</code>. Peak: 891 errors/5min at 14:40 UTC.</div>
            <div><span className="font-bold text-gray-900">Impact:</span> ~2,400 connected patient monitors unable to stream telemetry data for 17 minutes.</div>
            <div><span className="font-bold text-gray-900">Remediation:</span> Immediate rollback to v2.14.2 recommended. Hotfix PR #4721 submitted to correct pool size.</div>
            <div><span className="font-bold text-gray-900">Investigation Time:</span> 4 minutes 32 seconds (autonomous).</div>
          </div>
        </div>
        <div>
          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-2 block">Attachments</label>
          <div className="space-y-2">
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2 border">
              <Video size={14} className="text-red-500" />
              <span className="text-gray-700 font-medium">devin-session-DEV-9a3f-recording.mp4</span>
              <span className="text-gray-400 ml-auto">12m 32s</span>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2 border">
              <FileText size={14} className="text-blue-500" />
              <span className="text-gray-700 font-medium">rca-INC0041892-full-report.pdf</span>
              <span className="text-gray-400 ml-auto">4 pages</span>
            </div>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-start gap-3">
          <Layers size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="text-xs">
            <div className="font-bold text-blue-700">Change Request Auto-Created</div>
            <div className="text-blue-600 mt-0.5">CHG0012456 — Rollback IntelliVue EMEA telemetry to v2.14.2. Status: Awaiting Approval.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 5b — Devin Desktop: Verifies App UI (Post-Rollback)          */
/* ------------------------------------------------------------------ */

function DevinDesktopVerify() {
  const [browserLoaded, setBrowserLoaded] = useState(false);
  const [syncAnimating, setSyncAnimating] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setBrowserLoaded(true), 600);
    const t2 = setTimeout(() => setSyncAnimating(true), 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const TRIAL_ROWS_OK = [
    { id: "CT-EU-0847", site: "Berlin Charité", status: "SYNCED", time: "14:52 UTC", latency: "42ms" },
    { id: "CT-EU-1203", site: "Paris Hôpital Necker", status: "SYNCED", time: "14:52 UTC", latency: "38ms" },
    { id: "CT-EU-0519", site: "London Royal Free", status: "SYNCED", time: "14:51 UTC", latency: "41ms" },
    { id: "CT-EU-0982", site: "Amsterdam UMC", status: "SYNCED", time: "14:51 UTC", latency: "36ms" },
    { id: "CT-EU-0661", site: "Madrid La Paz", status: "SYNCED", time: "14:51 UTC", latency: "44ms" },
    { id: "CT-EU-0314", site: "Milano San Raffaele", status: "SYNCING", time: "14:52 UTC", latency: "—" },
  ];

  return (
    <div className="rounded-xl border border-gray-700 bg-[#1a1a2e] shadow-2xl overflow-hidden">
      {/* Devin Desktop chrome */}
      <div className="bg-[#0f0f1e] px-3 py-1.5 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Monitor size={12} className="text-devin-purple" />
          <span className="text-[10px] text-gray-500 font-mono">Devin Desktop — Post-Rollback Verification</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-green-400">Connected</span>
        </div>
      </div>

      {/* Browser window inside Devin's desktop */}
      <div className="m-2 sm:m-3 rounded-lg border border-gray-600 bg-white overflow-hidden shadow-lg">
        {/* Browser chrome */}
        <div className="bg-gray-100 px-3 py-2 flex items-center gap-2 border-b">
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white rounded px-3 py-1 text-[10px] sm:text-xs text-gray-500 font-mono border flex items-center gap-2">
            <Shield size={10} className="text-green-600 flex-shrink-0" />
            <span className="truncate">https://intellivue-telemetry.philips.com/admin/sync-dashboard</span>
          </div>
          <RefreshCw size={12} className={`text-gray-400 ${syncAnimating ? "" : "animate-spin"}`} />
        </div>

        {/* App Header — healthy state */}
        <div className="bg-gradient-to-r from-[#0d2137] to-[#1a3a5c] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-white/20 flex items-center justify-center">
              <Database size={14} className="text-white" />
            </div>
            <div>
              <div className="text-white text-xs font-bold">IntelliVue</div>
              <div className="text-white/50 text-[9px]">Telemetry Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded transition-all duration-700 ${browserLoaded ? "bg-green-500/20 border border-green-500/40" : "bg-yellow-500/20 border border-yellow-500/40"}`}>
              <Wifi size={10} className={browserLoaded ? "text-green-400" : "text-yellow-400"} />
              <span className={`text-[9px] font-semibold ${browserLoaded ? "text-green-300" : "text-yellow-300"}`}>
                {browserLoaded ? "EU-WEST-1 OPERATIONAL" : "EU-WEST-1 RECOVERING..."}
              </span>
            </div>
          </div>
        </div>

        {/* Success banner */}
        <div className={`bg-green-600 px-4 py-2 flex items-center gap-2 transition-opacity duration-500 ${browserLoaded ? "opacity-100" : "opacity-0"}`}>
          <CheckCircle2 size={12} className="text-white flex-shrink-0" />
          <span className="text-[10px] sm:text-xs text-white font-semibold">
            RECOVERED: Rollback to v2.14.2 complete — telemetry services restored — all EMEA monitors reconnected
          </span>
        </div>

        {/* Dashboard content — healthy */}
        <div className="p-3 sm:p-4 space-y-3 bg-gray-50">
          {/* Stats row — all green */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "Connected Monitors", value: "2,400", sub: "EMEA Region", color: "text-gray-800", bg: "bg-white" },
              { label: "Streaming OK", value: "2,388", sub: "12 reconnecting", color: "text-green-600", bg: "bg-green-50 border-green-200" },
              { label: "Avg Latency", value: "41ms", sub: "↓ Normal range", color: "text-green-600", bg: "bg-green-50 border-green-200" },
              { label: "Connection Pool", value: "12/50", sub: "HEALTHY", color: "text-green-600", bg: "bg-green-50 border-green-200" },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-lg border px-3 py-2`}>
                <div className="text-[9px] text-gray-400 uppercase tracking-wider">{stat.label}</div>
                <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-[9px] text-gray-400">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Trial sync table — healthy */}
          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="px-3 py-2 bg-gray-50 border-b flex items-center justify-between">
              <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">Recent Sync Operations</span>
              <span className="text-[9px] text-green-500 font-semibold">All 340 trials syncing</span>
            </div>
            <div className="divide-y">
              {TRIAL_ROWS_OK.map((row, i) => (
                <div
                  key={row.id}
                  className={`px-3 py-1.5 flex items-center gap-3 text-[10px] sm:text-xs transition-opacity duration-300 ${browserLoaded ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: `${i * 100 + 400}ms` }}
                >
                  {row.status === "SYNCING" ? (
                    <RefreshCw size={12} className="text-blue-500 animate-spin flex-shrink-0" />
                  ) : (
                    <CheckCircle2 size={12} className="text-green-500 flex-shrink-0" />
                  )}
                  <span className="font-mono text-gray-700 w-20 sm:w-24 flex-shrink-0">{row.id}</span>
                  <span className="text-gray-500 w-28 sm:w-36 truncate flex-shrink-0">{row.site}</span>
                  <span className={`font-bold flex-shrink-0 ${row.status === "SYNCING" ? "text-blue-600" : "text-green-600"}`}>{row.status}</span>
                  <span className="text-gray-400 ml-auto hidden sm:inline">{row.latency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Devin verification bar */}
      <div className="bg-[#0f0f1e] px-3 sm:px-4 py-2.5 border-t border-gray-800 flex items-start gap-3">
        <Bot size={14} className="text-devin-purple mt-0.5 flex-shrink-0" />
        <div className="text-[10px] sm:text-xs leading-relaxed">
          <span className="text-devin-purple font-semibold">Devin: </span>
          <span className="text-gray-400">
            Post-rollback verification complete. IntelliVue dashboard now shows 2,388/2,400 monitors streaming successfully (12 still reconnecting).
            Connection pool healthy at 12/50. Latency back to normal at 41ms avg. UI is fully operational for hospital ICU staff.
            Confirming fix in ServiceNow and attaching verification screenshot.
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 5 — Devin Video Recording                                    */
/* ------------------------------------------------------------------ */

function DevinRecording() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setProgress((p) => Math.min(p + 0.4, 100)), 50);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-xl border border-gray-800 bg-[#0d1117] shadow-2xl overflow-hidden">
      <div className="bg-[#161b22] px-4 py-2.5 flex items-center gap-3 border-b border-gray-800">
        <Video size={14} className="text-red-500" />
        <span className="text-xs text-gray-400">Devin Session Recording — INC0041892</span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[10px] text-red-400">12:32</span>
        </div>
      </div>
      <div className="p-3 sm:p-4 h-[300px] sm:h-[360px] font-mono text-[10px] sm:text-xs text-gray-300 space-y-1 overflow-hidden">
        <div className="text-green-400">$ kubectl get pods -n intellivue-telemetry-eu</div>
        <div className="text-gray-400">NAME                              READY   STATUS    RESTARTS</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-x2kl4   1/1     Running   0</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-m9p3j   1/1     Running   0</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-h5w8n   1/1     Running   3</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-q1r6t   1/1     Running   2</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-a4v7y   1/1     Running   1</div>
        <div className="text-gray-400">intellivue-telemetry-sync-7b9f4c6d8-c8d2f   1/1     Running   4</div>
        <div className="mt-2 text-green-400">$ kubectl logs intellivue-telemetry-sync-7b9f4c6d8-h5w8n --tail=5</div>
        <div className="text-red-400">ERROR 14:35:12Z ConnectionPoolExhausted: max connections (5) reached</div>
        <div className="text-red-400">ERROR 14:35:12Z Failed to acquire connection within 30000ms</div>
        <div className="text-red-400">ERROR 14:35:13Z TelemetryService: ingestion timed out for monitor MX800-EU-0847</div>
        <div className="text-yellow-400">WARN  14:35:13Z Circuit breaker OPEN for eu-west-1-primary</div>
        <div className="text-red-400">ERROR 14:35:14Z ConnectionPoolExhausted: max connections (5) reached</div>
        <div className="mt-2 text-green-400">$ git log --oneline -3 origin/main</div>
        <div className="text-gray-400">a3f7b21 feat: optimize connection pool for EU region</div>
        <div className="text-gray-400">e8c4d15 fix: update retry logic for sync timeouts</div>
        <div className="text-gray-400">b2a9f03 chore: bump dependencies</div>
        <div className="mt-2 text-green-400">$ git diff e8c4d15..a3f7b21 -- config/pool.yml</div>
        <div className="text-red-400">- max_pool_size: 50</div>
        <div className="text-green-400">+ max_pool_size: 5</div>
        <div className="mt-2 text-yellow-500 font-semibold">⚠ Configuration error detected: pool size reduced by 10x</div>
      </div>
      <div className="bg-[#161b22] px-4 py-3 border-t border-gray-800">
        <div className="w-full bg-gray-700 rounded-full h-1.5 mb-2">
          <div className="bg-red-500 h-1.5 rounded-full transition-all duration-100" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center justify-between text-[10px] text-gray-500">
          <div className="flex items-center gap-3">
            <PlayCircle size={16} className="text-white" />
            <span>{Math.floor((progress / 100) * 12)}:{String(Math.floor(((progress / 100) * 32) % 60)).padStart(2, "0")} / 12:32</span>
          </div>
          <span>Devin AI Session Recording — Full Audit Trail</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANEL 6 — MS Teams Post                                            */
/* ------------------------------------------------------------------ */

function TeamsPost() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
      <div className="bg-[#292b4a] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-2 text-white/80 text-xs">
          <MessageSquare size={14} />
          <span className="font-semibold">Microsoft Teams</span>
        </div>
      </div>
      <div className="bg-[#f5f5f5] border-b px-5 py-2.5 flex items-center gap-2 text-sm">
        <span className="font-bold text-gray-800"># incident-p1-alerts</span>
        <span className="text-gray-400 text-xs">| SRE Incident Channel</span>
      </div>
      <div className="p-5">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-devin-purple to-philips-accent flex items-center justify-center flex-shrink-0">
            <Bot size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-sm font-bold text-gray-800">Devin AI</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-devin-purple/10 text-devin-purple">APP</span>
              <span className="text-xs text-gray-400">Today at 14:47 UTC</span>
            </div>
            <div className="border border-gray-200 rounded-lg overflow-hidden max-w-lg">
              <div className="bg-devin-purple px-4 py-2">
                <div className="text-white font-bold text-sm flex items-center gap-2">
                  <Search size={14} /> Incident Investigation Complete
                </div>
              </div>
              <div className="p-4 space-y-3 text-xs bg-white">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-gray-400 text-[10px] uppercase">Incident</div>
                    <div className="font-semibold text-gray-800">INC0041892</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-[10px] uppercase">Priority</div>
                    <div className="font-semibold text-red-600">P1 — Critical</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-[10px] uppercase">Investigation Time</div>
                    <div className="font-semibold text-gray-800">4m 32s</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-[10px] uppercase">Confidence</div>
                    <div className="font-semibold text-green-600">High (97%)</div>
                  </div>
                </div>
                <div className="border-t pt-3">
                  <div className="text-gray-400 text-[10px] uppercase mb-1">Root Cause</div>
                  <div className="text-gray-800 leading-relaxed">
                    Connection pool exhaustion in IntelliVue EMEA telemetry service. Deploy v2.14.3 (PR #4721) misconfigured <code className="bg-gray-100 px-1 rounded">max_pool_size</code> from 50 → 5.
                  </div>
                </div>
                <div className="border-t pt-3">
                  <div className="text-gray-400 text-[10px] uppercase mb-1">Recommended Action</div>
                  <div className="text-gray-800">Immediate rollback to v2.14.2. Change request CHG0012456 auto-created.</div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-devin-purple text-white text-[10px] sm:text-[11px] font-semibold">
                    <PlayCircle size={12} /> Watch Recording
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-snow-green text-white text-[10px] sm:text-[11px] font-semibold">
                    <ExternalLink size={12} /> Open in ServiceNow
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-gray-200 text-gray-700 text-[10px] sm:text-[11px] font-semibold">
                    <CheckCircle2 size={12} /> Approve Rollback
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
              <Users size={12} />
              <span>
                <span className="text-teams-purple font-semibold">@sre-oncall</span>{" "}
                <span className="text-teams-purple font-semibold">@platform-leads</span>{" "}
                <span className="text-teams-purple font-semibold">@incident-commander</span>{" "}
                were notified
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-gray-100 text-xs">👀 3</span>
              <span className="px-2 py-0.5 rounded-full bg-gray-100 text-xs">👍 5</span>
              <span className="px-2 py-0.5 rounded-full bg-gray-100 text-xs">🚀 2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PANELS ARRAY                                                       */
/* ------------------------------------------------------------------ */

const PANELS: Record<string, () => React.ReactNode> = {
  "snow-incident": SNOWIncidentForm,
  "devin-session": DevinSession,
  "devin-ui-investigate": DevinDesktopInvestigate,
  "sumo-query": SplunkPanel,
  "snow-update": SNOWUpdated,
  "devin-ui-verify": DevinDesktopVerify,
  "devin-recording": DevinRecording,
  "teams-post": TeamsPost,
};

/* ------------------------------------------------------------------ */
/*  MAIN SECTION                                                       */
/* ------------------------------------------------------------------ */

export default function LiveDemoSection() {
  const [step, setStep] = useState(-1); // -1 = not started

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));
  const started = step >= 0;

  const Panel = started ? PANELS[STEPS[step].id] : null;

  return (
    <section id="demo" className="relative py-28 bg-philips-navy overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 mb-4">
            <Play size={14} className="text-philips-accent" />
            <span className="text-sm font-medium text-white/80">Interactive Demo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            See It In Action
          </h2>
          <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto">
            Walk through a real-world P1 incident from trigger to resolution —
            every screen Devin touches, every action it takes.
          </p>
        </motion.div>

        {/* Step indicators */}
        {started && (
          <div className="flex items-center justify-center gap-1 sm:gap-2 mb-8 flex-wrap">
            {STEPS.map((s, idx) => {
              const StepIcon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(idx)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    idx === step
                      ? "bg-white/15 text-white border border-white/30"
                      : idx < step
                      ? "bg-white/5 text-white/60 border border-white/10"
                      : "bg-transparent text-white/30 border border-white/5 hover:bg-white/5"
                  }`}
                >
                  <StepIcon size={14} />
                  <span className="hidden sm:inline">{s.label}</span>
                  {idx < step && <CheckCircle2 size={12} className="text-philips-teal" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Main content area */}
        <div className="max-w-4xl mx-auto">
          {!started ? (
            /* Start screen */
            <div className="text-center py-20">
              <button
                onClick={() => setStep(0)}
                className="w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center mx-auto mb-6 transition-colors cursor-pointer"
              >
                <Play size={32} className="text-white ml-1" />
              </button>
              <p className="text-white/40 text-sm">Click to begin the end-to-end walkthrough</p>
            </div>
          ) : (
            <>
              {/* Step title */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-8 h-8 rounded-lg ${STEPS[step].color} flex items-center justify-center`}>
                  {(() => { const I = STEPS[step].icon; return <I size={16} className="text-white" />; })()}
                </div>
                <div>
                  <div className="text-white font-bold">Step {step + 1}: {STEPS[step].label}</div>
                  <div className="text-white/40 text-xs flex items-center gap-1">
                    <ChevronRight size={10} />
                    {step < STEPS.length - 1 ? `Next: ${STEPS[step + 1].label}` : "Demo Complete"}
                  </div>
                </div>
              </div>

              {/* Panel */}
              {Panel && <Panel key={STEPS[step].id} />}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={goPrev}
                  disabled={step <= 0}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <span className="text-white/30 text-sm">{step + 1} / {STEPS.length}</span>
                {step < STEPS.length - 1 ? (
                  <button
                    onClick={goNext}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-philips-accent text-white text-sm font-semibold hover:bg-philips-blue transition-colors cursor-pointer"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={() => setStep(-1)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-philips-teal text-white text-sm font-semibold hover:bg-philips-blue transition-colors cursor-pointer"
                  >
                    Replay Demo
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
