// src/app/logs/page.tsx
"use client";

import { useState, useEffect } from "react";
import {
  Search, Filter, Download, RefreshCw, ChevronRight, ChevronDown,
  Shield, User, Clock, AlertTriangle, CheckCircle, Info, X,
  Home, Activity, Settings, Bell, Database, Lock
} from "lucide-react";

// ── TYPES ──────────────────────────────────────────────────────────────
interface LogEntry {
  id: string;
  timestamp: string;
  admin: string;
  action: string;
  module: string;
  ip: string;
  device: string;
  status: "success" | "warning" | "error" | "info";
  details?: string;
}

interface FilterState {
  search: string;
  admin: string;
  module: string;
  status: string;
  dateFrom: string;
  dateTo: string;
}

// ── MOCK DATA (à remplacer par MySQL plus tard) ──────────────────────
const MOCK_LOGS: LogEntry[] = [
  {
    id: "1",
    timestamp: "2026-05-02 14:32:18",
    admin: "Super Admin",
    action: "Connexion réussie",
    module: "Authentification",
    ip: "192.168.1.10",
    device: "Chrome / Windows",
    status: "success",
  },
  {
    id: "2",
    timestamp: "2026-05-02 14:28:05",
    admin: "Jean Kabongo",
    action: "Modification config site",
    module: "Configuration",
    ip: "192.168.1.25",
    device: "Firefox / macOS",
    status: "success",
    details: "Changement du logo principal",
  },
  {
    id: "3",
    timestamp: "2026-05-02 14:15:42",
    admin: "Système",
    action: "Backup automatique",
    module: "Base de données",
    ip: "localhost",
    device: "Cron Job",
    status: "info",
    details: "Export MySQL terminé · 24.5 Mo",
  },
  {
    id: "4",
    timestamp: "2026-05-02 13:58:11",
    admin: "Inconnu",
    action: "Tentative de connexion échouée",
    module: "Authentification",
    ip: "203.45.67.89",
    device: "Chrome / Android",
    status: "error",
    details: "Mot de passe incorrect · IP bloquée 1h",
  },
  {
    id: "5",
    timestamp: "2026-05-02 13:45:33",
    admin: "Marie Lukusa",
    action: "Export des logs",
    module: "Logs",
    ip: "192.168.1.30",
    device: "Safari / iOS",
    status: "success",
  },
  {
    id: "6",
    timestamp: "2026-05-02 13:22:09",
    admin: "Super Admin",
    action: "Suspension d'un compte",
    module: "Gestion Admins",
    ip: "192.168.1.10",
    device: "Chrome / Windows",
    status: "warning",
    details: "Compte 'Paul Mwamba' suspendu",
  },
];

// ── SOUS-COMPOSANTS PARTAGÉS ─────────────────────────────────────────

function StatusIcon({ status }: { status: LogEntry["status"] }) {
  const config = {
    success: { icon: <CheckCircle size={14} />, color: "#4ade80" },
    warning: { icon: <AlertTriangle size={14} />, color: "#fbbf24" },
    error: { icon: <X size={14} />, color: "#f87171" },
    info: { icon: <Info size={14} />, color: "#60a5fa" },
  };
  const { icon, color } = config[status];
  return <span style={{ color }}>{icon}</span>;
}

function ModuleBadge({ module }: { module: string }) {
  const colors: Record<string, string> = {
    "Authentification": "#ccff00",
    "Configuration": "#60a5fa",
    "Base de données": "#a78bfa",
    "Logs": "#4ade80",
    "Gestion Admins": "#fbbf24",
    "Sécurité": "#f87171",
  };
  return (
    <span className="px-2 py-0.5 rounded text-[10px] font-semibold"
      style={{ background: "rgba(255,255,255,0.06)", color: colors[module] || "rgba(255,255,255,0.6)" }}>
      {module}
    </span>
  );
}

// ── VERSION DESKTOP (avec Sidebar) ───────────────────────────────────
function LogsDesktop() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    admin: "all",
    module: "all",
    status: "all",
    dateFrom: "",
    dateTo: "",
  });
  const [showFilters, setShowFilters] = useState(false);

  // Mock fetch
  useEffect(() => {
    setTimeout(() => {
      setLogs(MOCK_LOGS);
      setLoading(false);
    }, 400);
  }, []);

  // Filtrage
  const filteredLogs = logs.filter((log) => {
    const matchSearch =
      log.admin.toLowerCase().includes(filters.search.toLowerCase()) ||
      log.action.toLowerCase().includes(filters.search.toLowerCase()) ||
      log.ip.includes(filters.search);
    const matchAdmin = filters.admin === "all" || log.admin === filters.admin;
    const matchModule = filters.module === "all" || log.module === filters.module;
    const matchStatus = filters.status === "all" || log.status === filters.status;
    return matchSearch && matchAdmin && matchModule && matchStatus;
  });

  const handleExportCSV = () => {
    const headers = ["ID", "Date", "Admin", "Action", "Module", "IP", "Appareil", "Statut", "Détails"];
    const rows = filteredLogs.map((l) => [l.id, l.timestamp, l.admin, l.action, l.module, l.ip, l.device, l.status, l.details || ""]);
    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `logs-it-memfa-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Syne:wght@600;700;800&display=swap');`}</style>
      <div className="flex h-screen overflow-hidden" style={{ background: "#09090b", color: "rgba(255,255,255,0.88)", fontFamily: "'DM Sans', sans-serif" }}>

        {/* ── SIDEBAR GAUCHE (TOUJOURS PRÉSENTE) ───────────────────── */}
        <aside className="flex flex-col items-center py-6 px-2 gap-3 flex-shrink-0 border-r z-10"
          style={{ width: 64, background: "#0a0a0a", borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "#ccff00" }}>
            <span className="font-black text-sm" style={{ fontFamily: "'Syne',sans-serif", color: "#000" }}>M</span>
          </div>
          {["dashboard", "admins", "logs", "config", "securite", "database", "notifications"].map((item, i) => (
            <div key={item} className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all"
              style={{ background: item === "logs" ? "#ccff00" : "transparent", color: item === "logs" ? "#000" : "rgba(255,255,255,0.45)" }}>
              {i === 0 ? <Home size={18} /> : i === 1 ? <User size={18} /> : i === 2 ? <Activity size={18} /> : i === 3 ? <Settings size={18} /> : i === 4 ? <Shield size={18} /> : i === 5 ? <Database size={18} /> : <Bell size={18} />}
            </div>
          ))}
          <div className="flex-1" />
          <div className="w-9 h-9 rounded-full" style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", border: "2px solid rgba(255,255,255,0.12)" }} />
        </aside>

        {/* ── CONTENU PRINCIPAL ────────────────────────────────────── */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

          {/* HEADER */}
          <header className="flex-shrink-0 px-6 py-4 border-b flex items-center justify-between"
            style={{ borderColor: "rgba(255,255,255,0.07)", background: "#09090b" }}>
            <div>
              <h1 className="text-xl font-black" style={{ fontFamily: "'Syne', sans-serif" }}>
                Logs d'<span style={{ color: "#ccff00" }}>Activité</span>
              </h1>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                {filteredLogs.length} entrées · Dernière mise à jour: Il y a 2 min
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}>
                <Download size={14} /> Export CSV
              </button>
              <button onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: filters.search || filters.admin !== "all" ? "#ccff00" : "rgba(255,255,255,0.06)", color: filters.search || filters.admin !== "all" ? "#000" : "rgba(255,255,255,0.7)" }}>
                <Filter size={14} /> {showFilters ? "Masquer" : "Filtres"}
              </button>
            </div>
          </header>

          {/* FILTRES (expandable) */}
          {showFilters && (
            <div className="flex-shrink-0 px-6 py-4 border-b grid grid-cols-5 gap-3"
              style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <input type="text" placeholder="Rechercher..." value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="px-3 py-2 rounded-xl border text-xs outline-none"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }} />
              <select value={filters.admin} onChange={(e) => setFilters({ ...filters, admin: e.target.value })}
                className="px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
                <option value="all">Tous les admins</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Jean Kabongo">Jean Kabongo</option>
                <option value="Marie Lukusa">Marie Lukusa</option>
              </select>
              <select value={filters.module} onChange={(e) => setFilters({ ...filters, module: e.target.value })}
                className="px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
                <option value="all">Tous les modules</option>
                <option value="Authentification">Authentification</option>
                <option value="Configuration">Configuration</option>
                <option value="Base de données">Base de données</option>
              </select>
              <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
                <option value="all">Tous les statuts</option>
                <option value="success">Succès</option>
                <option value="warning">Avertissement</option>
                <option value="error">Erreur</option>
                <option value="info">Info</option>
              </select>
              <button onClick={() => { setFilters({ search: "", admin: "all", module: "all", status: "all", dateFrom: "", dateTo: "" }); setLogs(MOCK_LOGS); }}
                className="px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}>
                Réinitialiser
              </button>
            </div>
          )}

          {/* TABLEAU DES LOGS */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {loading ? (
                <div className="flex items-center justify-center h-64"><RefreshCw className="animate-spin" size={24} style={{ color: "#ccff00" }} /></div>
              ) : filteredLogs.length === 0 ? (
                <div className="text-center py-16"><Activity size={48} style={{ color: "rgba(255,255,255,0.1)", margin: "0 auto 1rem" }} /><p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Aucun log trouvé avec ces filtres</p></div>
              ) : (
                <div className="rounded-2xl border overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                  <table className="w-full">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Date</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Admin</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Action</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Module</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>IP</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Statut</th>
                        <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Détails</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="border-t hover:bg-white/5 transition-all cursor-pointer"
                          style={{ borderColor: "rgba(255,255,255,0.05)" }}
                          onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2 text-[12px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                              <Clock size={12} />{log.timestamp.split(" ")[1]}
                            </div>
                            <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>{log.timestamp.split(" ")[0]}</p>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: "linear-gradient(135deg, #60a5fa, #a78bfa)", color: "#fff" }}>
                                {log.admin.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-sm font-semibold">{log.admin}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3"><p className="text-sm">{log.action}</p></td>
                          <td className="px-4 py-3"><ModuleBadge module={log.module} /></td>
                          <td className="px-4 py-3"><p className="text-[12px]" style={{ color: "rgba(255,255,255,0.6)" }}>{log.ip}</p></td>
                          <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[12px]"><StatusIcon status={log.status} /><span style={{ color: "rgba(255,255,255,0.6)" }}>{log.status}</span></div></td>
                          <td className="px-4 py-3 text-right">
                            <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 transition-all" style={{ color: "rgba(255,255,255,0.4)" }}>
                              <ChevronDown size={14} className={expandedId === log.id ? "rotate-180 transition-transform" : "transition-transform"} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Détails expansible */}
                  {expandedId && (
                    <div className="px-6 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
                      {filteredLogs.find((l) => l.id === expandedId)?.details && (
                        <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <strong>Détails:</strong> {filteredLogs.find((l) => l.id === expandedId)?.details}
                        </p>
                      )}
                      <p className="text-[11px] mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                        <strong>Appareil:</strong> {filteredLogs.find((l) => l.id === expandedId)?.device}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Pagination */}
              {filteredLogs.length > 0 && (
                <div className="flex items-center justify-between mt-4 text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                  <span>Affichage de <strong style={{ color: "rgba(255,255,255,0.7)" }}>{filteredLogs.length}</strong> sur <strong style={{ color: "rgba(255,255,255,0.7)" }}>{logs.length}</strong> logs</span>
                  <div className="flex items-center gap-1">
                    <button className="px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all disabled:opacity-40" disabled>Précédent</button>
                    <button className="px-3 py-1.5 rounded-lg bg-[#ccff00] text-[#000] font-semibold">1</button>
                    <button className="px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all disabled:opacity-40" disabled>Suivant</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── VERSION MOBILE (avec Bottom Nav) ─────────────────────────────────
function LogsMobile() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"home" | "logs" | "config">("logs");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => { setLogs(MOCK_LOGS); setLoading(false); }, 400);
  }, []);

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Syne:wght@700;800&display=swap'); * { -webkit-tap-highlight-color: transparent; } :root { color-scheme: dark; }`}</style>
      <div className="flex flex-col min-h-screen pb-28" style={{ background: "#09090b", color: "rgba(255,255,255,0.9)", fontFamily: "'DM Sans', sans-serif", maxWidth: 430, margin: "0 auto" }}>

        {/* STATUS BAR */}
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>
          <span>9:41</span><div className="flex items-center gap-1.5"><span>●●●●</span><span>100%</span></div>
        </div>

        {/* HEADER */}
        <header className="sticky top-0 z-20 px-5 py-3 flex items-center justify-between" style={{ background: "rgba(9,9,11,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#ccff00" }}><span className="text-xs font-black" style={{ fontFamily: "'Syne', sans-serif", color: "#000" }}>M</span></div>
            <span className="font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>Logs</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}><Search size={16} style={{ color: "rgba(255,255,255,0.5)" }} /></button>
            <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}><Bell size={16} style={{ color: "rgba(255,255,255,0.5)" }} /><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#ccff00", border: "1.5px solid #09090b" }} /></button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-black" style={{ fontFamily: "'Syne', sans-serif" }}>Logs d'<span style={{ color: "#ccff00" }}>Activité</span></h1>
            <button onClick={() => alert("Export CSV (mock)")} className="px-3 py-1.5 rounded-xl text-xs font-bold" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}><Download size={12} /></button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40"><RefreshCw className="animate-spin" size={20} style={{ color: "#ccff00" }} /></div>
          ) : logs.length === 0 ? (
            <div className="text-center py-16"><Activity size={40} style={{ color: "rgba(255,255,255,0.1)", margin: "0 auto 1rem" }} /><p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Aucun log trouvé</p></div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div key={log.id} className="rounded-2xl border overflow-hidden active:scale-[0.99] transition-all" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                  {/* Header de la carte */}
                  <div className="p-4 flex items-center justify-between" onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}>
                    <div className="flex items-center gap-3">
                      <StatusIcon status={log.status} />
                      <div>
                        <p className="text-sm font-semibold">{log.action}</p>
                        <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>{log.admin} · {log.timestamp.split(" ")[1]}</p>
                      </div>
                    </div>
                    <ChevronDown size={16} className={`transition-transform ${expandedId === log.id ? "rotate-180" : ""}`} style={{ color: "rgba(255,255,255,0.3)" }} />
                  </div>
                  {/* Détails expansibles */}
                  {expandedId === log.id && (
                    <div className="px-4 pb-4 pt-0 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div><p style={{ color: "rgba(255,255,255,0.35)" }}>Module</p><p className="font-semibold"><ModuleBadge module={log.module} /></p></div>
                        <div><p style={{ color: "rgba(255,255,255,0.35)" }}>IP</p><p className="font-semibold">{log.ip}</p></div>
                        <div><p style={{ color: "rgba(255,255,255,0.35)" }}>Appareil</p><p className="font-semibold">{log.device}</p></div>
                        <div><p style={{ color: "rgba(255,255,255,0.35)" }}>Date</p><p className="font-semibold">{log.timestamp.split(" ")[0]}</p></div>
                      </div>
                      {log.details && <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}><strong>Détails:</strong> {log.details}</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>

        {/* BOTTOM NAV */}
        <nav className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-4 pt-3 pb-6 z-50" style={{ background: "rgba(9,9,11,0.95)", backdropFilter: "blur(24px)", borderTop: "1px solid rgba(255,255,255,0.06)", maxWidth: 430, margin: "0 auto" }}>
          {["home", "logs", "config"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab as any)} className="flex flex-col items-center gap-1" style={{ color: activeTab === tab ? "#ccff00" : "rgba(255,255,255,0.3)" }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: activeTab === tab ? "rgba(204,255,0,0.12)" : "transparent" }}>
                {tab === "home" ? <Home size={20} /> : tab === "logs" ? <Activity size={20} /> : <Settings size={20} />}
              </div>
              <span className="text-[10px] font-semibold capitalize">{tab === "home" ? "Accueil" : tab}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}

// ── COMPOSANT PRINCIPAL (Détection appareil) ─────────────────────────
export default function LogsPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const ua = navigator.userAgent || navigator.vendor;
      const mobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua) || window.innerWidth <= 768;
      setIsMobile(mobile);
    };
    checkDevice();
    setMounted(true);
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  if (!mounted) {
    return <div className="flex items-center justify-center min-h-screen" style={{ background: "#09090b" }}><div className="w-8 h-8 border-2 border-t-[#ccff00] rounded-full animate-spin" /></div>;
  }

  return isMobile ? <LogsMobile /> : <LogsDesktop />;
}
