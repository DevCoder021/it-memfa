// src/app/admins/page.tsx
"use client";

import { useState, useEffect } from "react";
import {
  Search, Plus, MoreHorizontal, Edit2, Trash2, Ban, RefreshCw,
  Shield, Mail, User, Calendar, Clock, Filter, Download, X,
  Home, Activity, Settings, ChevronRight, Bell
} from "lucide-react";

// ── TYPES ──────────────────────────────────────────────────────────────
interface Admin {
  id: string;
  name: string;
  email: string;
  role: "superadmin" | "admin" | "editor" | "viewer";
  status: "active" | "suspended" | "pending";
  lastLogin: string;
  createdAt: string;
  permissions: string[];
}

// ── SOUS-COMPOSANTS PARTAGÉS ─────────────────────────────────────────

function StatusBadge({ status }: { status: Admin["status"] }) {
  const config = {
    active: { bg: "rgba(74,222,128,0.12)", color: "#4ade80", label: "Actif" },
    suspended: { bg: "rgba(248,113,113,0.12)", color: "#f87171", label: "Suspendu" },
    pending: { bg: "rgba(251,191,36,0.12)", color: "#fbbf24", label: "En attente" },
  };
  const { bg, color, label } = config[status];
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ background: bg, color }}>
      {label}
    </span>
  );
}

function RoleBadge({ role }: { role: Admin["role"] }) {
  const config = {
    superadmin: { bg: "#ccff00", color: "#000", label: "Super Admin" },
    admin: { bg: "rgba(96,165,250,0.12)", color: "#60a5fa", label: "Admin" },
    editor: { bg: "rgba(167,139,250,0.12)", color: "#a78bfa", label: "Éditeur" },
    viewer: { bg: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", label: "Lecteur" },
  };
  const { bg, color, label } = config[role];
  return (
    <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: bg, color }}>
      {label}
    </span>
  );
}

// ── VERSION DESKTOP (avec Sidebar) ───────────────────────────────────
function AdminsDesktop() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);

  // Mock fetch
  useEffect(() => {
    setTimeout(() => {
      setAdmins([
        { id: "1", name: "Super Admin", email: "admin@it-memfa.org", role: "superadmin", status: "active", lastLogin: "Il y a 2 min", createdAt: "2024-01-15", permissions: ["all"] },
        { id: "2", name: "Jean Kabongo", email: "jean.k@memfa.ci", role: "admin", status: "active", lastLogin: "Il y a 2 heures", createdAt: "2024-03-22", permissions: ["dashboard", "admins"] },
        { id: "3", name: "Marie Lukusa", email: "marie.l@memfa.ci", role: "editor", status: "active", lastLogin: "Hier", createdAt: "2024-05-10", permissions: ["dashboard"] },
        { id: "4", name: "Paul Mwamba", email: "paul.m@memfa.ci", role: "viewer", status: "suspended", lastLogin: "Il y a 1 semaine", createdAt: "2024-02-01", permissions: ["dashboard"] },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const filteredAdmins = admins.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "all" || a.role === filterRole;
    const matchStatus = filterStatus === "all" || a.status === filterStatus;
    return matchSearch && matchRole && matchStatus;
  });

  const handleSaveAdmin = (updated: Admin) => {
    setAdmins((prev) => {
      const exists = prev.find((a) => a.id === updated.id);
      return exists ? prev.map((a) => (a.id === updated.id ? updated : a)) : [...prev, updated];
    });
    setModalOpen(false);
  };

  const handleSuspend = (id: string) => {
    if (!confirm("Suspendre cet admin ?")) return;
    setAdmins((prev) => prev.map((a) => (a.id === id ? { ...a, status: "suspended" as const } : a)));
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
          {/* Nav items simplifiés */}
          {["dashboard", "admins", "logs", "config"].map((item, i) => (
            <div key={item} className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all"
              style={{ background: item === "admins" ? "#ccff00" : "transparent", color: item === "admins" ? "#000" : "rgba(255,255,255,0.45)" }}>
              {i === 0 ? <Shield size={18} /> : i === 1 ? <User size={18} /> : i === 2 ? <Activity size={18} /> : <Settings size={18} />}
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
                Gestion des <span style={{ color: "#ccff00" }}>Admins</span>
              </h1>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                {admins.length} comptes · {admins.filter((a) => a.status === "active").length} actifs
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}>
                <Download size={14} /> Export CSV
              </button>
              <button onClick={() => { setEditingAdmin(null); setModalOpen(true); }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90"
                style={{ background: "#ccff00", color: "#000" }}>
                <Plus size={14} strokeWidth={3} /> Nouvel admin
              </button>
            </div>
          </header>

          {/* FILTRES */}
          <div className="flex-shrink-0 px-6 py-3 border-b flex items-center gap-3"
            style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
              <Search size={14} style={{ color: "rgba(255,255,255,0.3)" }} />
              <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent border-none outline-none text-xs w-48" style={{ color: "rgba(255,255,255,0.7)" }} />
            </div>
            <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}
              className="px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
              <option value="all">Tous rôles</option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="editor">Éditeur</option>
              <option value="viewer">Lecteur</option>
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
              <option value="all">Tous statuts</option>
              <option value="active">Actifs</option>
              <option value="suspended">Suspendus</option>
            </select>
            <div className="flex-1" />
            <button onClick={() => setLoading(true) || setTimeout(() => setLoading(false), 400)}
              className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5" style={{ color: "rgba(255,255,255,0.4)" }}>
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            </button>
          </div>

          {/* TABLEAU */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {loading ? (
                <div className="flex items-center justify-center h-64"><RefreshCw className="animate-spin" size={24} style={{ color: "#ccff00" }} /></div>
              ) : filteredAdmins.length === 0 ? (
                <div className="text-center py-16"><Shield size={48} style={{ color: "rgba(255,255,255,0.1)", margin: "0 auto 1rem" }} /><p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Aucun admin trouvé</p></div>
              ) : (
                <div className="rounded-2xl border overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                  <table className="w-full">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Admin</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Rôle</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Statut</th>
                        <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Dernière connexion</th>
                        <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAdmins.map((admin) => (
                        <tr key={admin.id} className="border-t hover:bg-white/5 transition-all" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ background: "linear-gradient(135deg, #60a5fa, #a78bfa)", color: "#fff" }}>
                                {admin.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-semibold">{admin.name}</p>
                                <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>{admin.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><RoleBadge role={admin.role} /></td>
                          <td className="px-4 py-3"><StatusBadge status={admin.status} /></td>
                          <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[12px]" style={{ color: "rgba(255,255,255,0.6)" }}><Clock size={12} />{admin.lastLogin}</div></td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button onClick={() => { setEditingAdmin(admin); setModalOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5" style={{ color: "rgba(255,255,255,0.4)" }} title="Modifier"><Edit2 size={14} /></button>
                              <button onClick={() => handleSuspend(admin.id)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5" style={{ color: admin.status === "suspended" ? "#fbbf24" : "rgba(255,255,255,0.4)" }} title={admin.status === "suspended" ? "Réactiver" : "Suspendre"}>{admin.status === "suspended" ? <RefreshCw size={14} /> : <Ban size={14} />}</button>
                              <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5" style={{ color: "rgba(255,255,255,0.4)" }}><MoreHorizontal size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MODAL (simplifiée) */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={() => setModalOpen(false)}>
            <div className="w-full max-w-lg rounded-3xl border overflow-hidden" style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }} onClick={(e) => e.stopPropagation()}>
              <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                <h2 className="text-lg font-black" style={{ fontFamily: "'Syne', sans-serif" }}>{editingAdmin ? "Modifier" : "Nouvel admin"}</h2>
                <button onClick={() => setModalOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5"><X size={16} style={{ color: "rgba(255,255,255,0.4)" }} /></button>
              </div>
              <div className="p-6 space-y-4">
                <input type="text" placeholder="Nom" className="w-full px-4 py-3 rounded-xl border outline-none" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }} />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border outline-none" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }} />
                <select className="w-full px-4 py-3 rounded-xl border outline-none bg-transparent" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }}>
                  <option value="viewer">Lecteur</option><option value="editor">Éditeur</option><option value="admin">Admin</option><option value="superadmin">Super Admin</option>
                </select>
                <div className="flex gap-3 pt-4">
                  <button onClick={() => setModalOpen(false)} className="flex-1 py-3 rounded-xl font-semibold text-sm" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}>Annuler</button>
                  <button onClick={() => handleSaveAdmin({ id: editingAdmin?.id || String(Date.now()), name: "Test", email: "test@test.com", role: "viewer", status: "active", lastLogin: "Jamais", createdAt: new Date().toISOString().split("T")[0], permissions: ["dashboard"] })} className="flex-1 py-3 rounded-xl font-bold text-sm" style={{ background: "#ccff00", color: "#000" }}>{editingAdmin ? "Mettre à jour" : "Créer"}</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ── VERSION MOBILE (avec Bottom Nav) ─────────────────────────────────
function AdminsMobile() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"home" | "admins" | "logs" | "config">("admins");

  useEffect(() => {
    setTimeout(() => {
      setAdmins([
        { id: "1", name: "Super Admin", email: "admin@it-memfa.org", role: "superadmin", status: "active", lastLogin: "Il y a 2 min", createdAt: "2024-01-15", permissions: ["all"] },
        { id: "2", name: "Jean Kabongo", email: "jean.k@memfa.ci", role: "admin", status: "active", lastLogin: "Il y a 2 heures", createdAt: "2024-03-22", permissions: ["dashboard"] },
        { id: "3", name: "Marie Lukusa", email: "marie.l@memfa.ci", role: "editor", status: "active", lastLogin: "Hier", createdAt: "2024-05-10", permissions: ["dashboard"] },
      ]);
      setLoading(false);
    }, 400);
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
            <span className="font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>Admins</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}><Search size={16} style={{ color: "rgba(255,255,255,0.5)" }} /></button>
            <button className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}><Bell size={16} style={{ color: "rgba(255,255,255,0.5)" }} /><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#ccff00", border: "1.5px solid #09090b" }} /></button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-black" style={{ fontFamily: "'Syne', sans-serif" }}>Gestion des <span style={{ color: "#ccff00" }}>Admins</span></h1>
            <button onClick={() => alert("Nouvel admin (mock)")} className="px-3 py-1.5 rounded-xl text-xs font-bold" style={{ background: "#ccff00", color: "#000" }}><Plus size={12} strokeWidth={3} /></button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40"><RefreshCw className="animate-spin" size={20} style={{ color: "#ccff00" }} /></div>
          ) : (
            <div className="space-y-3">
              {admins.map((admin) => (
                <div key={admin.id} className="p-4 rounded-2xl border active:scale-[0.99] transition-all" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg, #60a5fa, #a78bfa)", color: "#fff" }}>{admin.name.charAt(0).toUpperCase()}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{admin.name}</p>
                      <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>{admin.email}</p>
                    </div>
                    <StatusBadge status={admin.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <RoleBadge role={admin.role} />
                    <div className="flex items-center gap-1">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ color: "rgba(255,255,255,0.4)" }}><Edit2 size={14} /></button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ color: "rgba(255,255,255,0.4)" }}><MoreHorizontal size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* BOTTOM NAV */}
        <nav className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-4 pt-3 pb-6 z-50" style={{ background: "rgba(9,9,11,0.95)", backdropFilter: "blur(24px)", borderTop: "1px solid rgba(255,255,255,0.06)", maxWidth: 430, margin: "0 auto" }}>
          {["home", "admins", "logs", "config"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab as any)} className="flex flex-col items-center gap-1" style={{ color: activeTab === tab ? "#ccff00" : "rgba(255,255,255,0.3)" }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: activeTab === tab ? "rgba(204,255,0,0.12)" : "transparent" }}>
                {tab === "home" ? <Home size={20} /> : tab === "admins" ? <User size={20} /> : tab === "logs" ? <Activity size={20} /> : <Settings size={20} />}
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
export default function AdminsPage() {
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

  return isMobile ? <AdminsMobile /> : <AdminsDesktop />;
}