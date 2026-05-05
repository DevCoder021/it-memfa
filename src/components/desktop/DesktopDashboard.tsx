"use client";
import { useState } from "react";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, Users, Bell, Clock, Mail, BarChart2,
  MessageSquare, Settings, Search, TrendingUp, TrendingDown,
  MoreHorizontal, Plus, ChevronLeft, ChevronRight, Check,
  Calendar, Edit2, LogOut, Loader2
} from "lucide-react";
import SystemHealthCard from "@/components/shared/health/SystemHealthCard"; // <--- AJOUT

// ─── TYPES ──────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  color: string;
  bgColor: string;
}
interface InvoiceItemProps {
  id: string;
  status: string;
  amount: string;
  days: string;
  active: boolean;
  onClick: () => void;
}
interface ActivityItemProps {
  time: string;
  text: string;
  dotColor: string;
}
interface TaskItemProps {
  text: string;
  duration: string;
  progress: number;
  date: string;
  done: boolean;
}
interface NavItemProps {
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
}

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────────────
function NavItem({ icon, active = false, badge }: NavItemProps) {
  return (
    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl cursor-pointer transition-all duration-150 group"
      style={{ background: active ? "#ccff00" : "transparent" }}>
      <div style={{ color: active ? "#000" : "rgba(255,255,255,0.45)" }}
        className="group-hover:text-white transition-colors">
        {icon}
      </div>
      {badge !== undefined && (
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
          style={{ background: "#ccff00", color: "#000" }}>
          {badge}
        </span>
      )}
    </div>
  );
}

function StatCard({ label, value, trend, trendUp, color, bgColor }: StatCardProps) {
  return (
    <div className="rounded-2xl p-5 border transition-all duration-200 hover:border-white/20 cursor-default"
      style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
      <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-black tracking-tight" style={{ color, fontFamily: "'Syne', sans-serif" }}>{value}</span>
        <span className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-full font-medium"
          style={{ background: trendUp ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.1)", color: trendUp ? "#4ade80" : "#f87171" }}>
          {trendUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {trend}
        </span>
      </div>
      <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-full rounded-full" style={{ width: "65%", background: bgColor }} />
      </div>
    </div>
  );
}

function InvoiceItem({ id, status, amount, days, active, onClick }: InvoiceItemProps) {
  return (
    <div onClick={onClick} className="p-4 rounded-xl border cursor-pointer transition-all duration-150"
      style={{
        background: active ? "#ccff00" : "rgba(255,255,255,0.03)",
        borderColor: active ? "#ccff00" : "rgba(255,255,255,0.07)",
        color: active ? "#000" : "inherit"
      }}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-bold">{id}</span>
        <span className="text-[11px]" style={{ opacity: 0.55 }}>{days}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px]" style={{ opacity: 0.55 }}>{status}</span>
        <span className="text-sm font-bold">{amount}</span>
      </div>
    </div>
  );
}

function TaskItem({ text, duration, progress, date, done }: TaskItemProps) {
  return (
    <div className="flex items-center gap-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
      <div className="w-4 h-4 rounded-md border flex-shrink-0 flex items-center justify-center"
        style={{ background: done ? "#ccff00" : "transparent", borderColor: done ? "#ccff00" : "rgba(255,255,255,0.2)" }}>
        {done && <Check size={10} strokeWidth={3} color="#000" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium truncate" style={{ textDecoration: done ? "line-through" : "none", opacity: done ? 0.45 : 1 }}>{text}</p>
        <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{duration}</p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="w-16 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full" style={{ width: `${progress}%`, background: "#ccff00" }} />
        </div>
        <span className="text-[11px] w-10 text-right" style={{ color: "rgba(255,255,255,0.4)" }}>{date}</span>
      </div>
    </div>
  );
}

function ActivityItem({ time, text, dotColor }: ActivityItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: dotColor }} />
      <div>
        <p className="text-[12.5px] leading-snug" style={{ color: "rgba(255,255,255,0.7)" }}>{text}</p>
        <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{time}</p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="rounded-2xl p-5 border flex flex-col gap-3 cursor-pointer transition-all duration-150 hover:border-white/20"
      style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: "rgba(204,255,0,0.1)", color: "#ccff00" }}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>{sub}</p>
      </div>
    </div>
  );
}

// ─── CALENDAR MINI ───────────────────────────────────────────────────────────
function MiniCalendar() {
  const days = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];
  const dates = [14, 15, 16, 17, 18, 19, 20];
  const active = 18;
  const slots = [
    { time: "04:30–06:00", title: "Team meeting", sub: "12:30–12:30 PM", color: "#ccff00" },
    { time: "11:30–12:30", title: "Réunion client", sub: "Nouveau partenaire", color: "#60a5fa" },
  ];
  return (
    <div className="rounded-2xl border overflow-hidden" style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
        <span className="text-sm font-bold" style={{ fontFamily: "'Syne',sans-serif" }}>Mai 2026</span>
        <div className="flex gap-1">
          <button className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}>
            <ChevronLeft size={13} />
          </button>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
      <div className="px-4 pt-3 pb-1 grid grid-cols-7 gap-1">
        {days.map(d => (
          <div key={d} className="text-center text-[10px] uppercase tracking-wide pb-2" style={{ color: "rgba(255,255,255,0.3)" }}>{d}</div>
        ))}
        {dates.map(d => (
          <div key={d} className="flex items-center justify-center w-8 h-8 mx-auto rounded-full text-sm font-medium cursor-pointer transition-all"
            style={{
              background: d === active ? "#ccff00" : "transparent",
              color: d === active ? "#000" : "rgba(255,255,255,0.65)",
              fontWeight: d === active ? 700 : 400
            }}>
            {d}
          </div>
        ))}
      </div>
      <div className="px-4 pb-4 space-y-2 mt-2">
        {slots.map((s, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="w-1 h-full min-h-[32px] rounded-full flex-shrink-0" style={{ background: s.color }} />
            <div>
              <p className="text-[12px] font-semibold">{s.title}</p>
              <p className="text-[10.5px]" style={{ color: "rgba(255,255,255,0.35)" }}>{s.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
const INVOICES = [
  { id: "#404-002", status: "Non envoyée", amount: "$80 770", days: "dans 4 jours" },
  { id: "#436-001", status: "Consultée", amount: "$27 114", days: "dans 4 mois" },
  { id: "#427-012", status: "Non envoyée", amount: "$53 154", days: "dans 5 jours" },
  { id: "#424-112", status: "Consultée", amount: "$61 223", days: "dans 16 jours" },
];

export default function DesktopDashboard() {
  const [activeInvoice, setActiveInvoice] = useState(2);
  const [loggingOut, setLoggingOut] = useState(false);
  const inv = INVOICES[activeInvoice];

  const handleLogout = async () => {
    setLoggingOut(true);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Syne:wght@600;700;800&display=swap');`}</style>
      <div className="flex h-screen overflow-hidden"
        style={{ background: "#0a0a0a", color: "rgba(255,255,255,0.88)", fontFamily: "'DM Sans', sans-serif" }}>

        {/* ── LEFT ICON SIDEBAR ────────────────────────── */}
        <aside className="flex flex-col items-center py-6 px-2 gap-3 flex-shrink-0 border-r z-10"
          style={{ width: 64, background: "#0a0a0a", borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 flex-shrink-0"
            style={{ background: "#ccff00" }}>
            <span className="font-black text-sm" style={{ fontFamily: "'Syne',sans-serif", color: "#000" }}>M</span>
          </div>

          <NavItem icon={<LayoutDashboard size={18} />} active />
          <NavItem icon={<Users size={18} />} />
          <NavItem icon={<Clock size={18} />} badge={3} />
          <NavItem icon={<Bell size={18} />} badge={1} />
          <NavItem icon={<Calendar size={18} />} />
          <NavItem icon={<BarChart2 size={18} />} />
          <NavItem icon={<Mail size={18} />} />
          <NavItem icon={<MessageSquare size={18} />} />

          <div className="flex-1" />
          
          {/* Bouton Déconnexion */}
          <button 
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center justify-center w-10 h-10 rounded-xl cursor-pointer transition-all duration-150 group mb-2 hover:bg-white/10"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            {loggingOut ? <Loader2 size={18} className="animate-spin" /> : <LogOut size={18} />}
          </button>

          <div className="w-9 h-9 rounded-full mt-2 flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", border: "2px solid rgba(255,255,255,0.12)" }} />
        </aside>

        {/* ── MAIN AREA ──────────────────────────────────── */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

          {/* TOPBAR */}
          <nav className="flex-shrink-0 flex items-center justify-between px-6 border-b"
            style={{ height: 56, borderColor: "rgba(255,255,255,0.07)", background: "#0a0a0a" }}>
            <div>
              <p className="text-[11px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Jeudi, 30 Avril 2026</p>
              <h1 className="text-lg font-black leading-tight" style={{ fontFamily: "'Syne',sans-serif" }}>
                Bonjour, <span style={{ color: "#ccff00" }}>Admin</span> 👋
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 border"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                <Search size={14} style={{ color: "rgba(255,255,255,0.3)" }} />
                <input placeholder="Rechercher (Cmd+K)" readOnly
                  className="bg-transparent border-none outline-none text-xs w-44"
                  style={{ color: "rgba(255,255,255,0.7)" }} />
                <kbd className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.3)" }}>⌘K</kbd>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90"
                style={{ background: "#ccff00", color: "#000" }}>
                <Plus size={13} strokeWidth={3} />
                Nouveau board
              </button>
            </div>
          </nav>

          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 flex flex-col gap-5">

              {/* FEATURE CARDS */}
              <div className="grid grid-cols-3 gap-4">
                <FeatureCard icon={<LayoutDashboard size={18} />} title="Rester organisé" sub="Structure claire pour vos données" />
                <FeatureCard icon={<Edit2 size={18} />} title="Sync des notes" sub="Tout est sauvegardé en temps réel" />
                <FeatureCard icon={<Users size={18} />} title="Collaborer" sub="Partagez avec votre équipe" />
              </div>

              {/* ─ NOUVELLE CARTE SANTÉ SYSTÈME (MODULE 1) ────────────── */}
              {/* Remplace l'ancienne StatCard "Santé Serveur" par le composant complet */}
              <SystemHealthCard /> 
              {/* Fin nouvelle carte */}

              {/* STATS ROW (Reste des stats) */}
              <div className="grid grid-cols-3 gap-4">
                <StatCard label="Utilisateurs Actifs" value="1 240" trend="+12%" trendUp color="#60a5fa" bgColor="#60a5fa" />
                <StatCard label="Requêtes / sec" value="842" trend="−2%" trendUp={false} color="#a78bfa" bgColor="#a78bfa" />
                <StatCard label="Alertes Sécurité" value="0" trend="Aucune" trendUp color="#4ade80" bgColor="#4ade80" />
              </div>

              {/* WORKSPACE */}
              <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1.4fr 1fr" }}>

                {/* INVOICES */}
                <div className="rounded-2xl border overflow-hidden flex flex-col"
                  style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
                  <div className="px-5 py-4 border-b flex items-center justify-between flex-shrink-0"
                    style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                    <span className="text-sm font-bold" style={{ fontFamily: "'Syne',sans-serif" }}>Invoices</span>
                    <button className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: "#ccff00" }}>
                      <Plus size={12} strokeWidth={3} /> Nouvelle
                    </button>
                  </div>
                  <div className="p-3 space-y-2 flex-1">
                    {INVOICES.map((inv, i) => (
                      <InvoiceItem key={inv.id} {...inv} active={i === activeInvoice} onClick={() => setActiveInvoice(i)} />
                    ))}
                  </div>
                </div>

                {/* INVOICE DETAIL + TASKS */}
                <div className="flex flex-col gap-4">
                  {/* Detail card */}
                  <div className="rounded-2xl border p-5 flex flex-col gap-5"
                    style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h2 className="text-xl font-black" style={{ fontFamily: "'Syne',sans-serif" }}>{inv.id}</h2>
                          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide"
                            style={{ background: "#ccff00", color: "#000" }}>{inv.status}</span>
                        </div>
                        <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.35)" }}>Entreprise : BlueRock</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>Client</p>
                        <div className="flex items-center gap-2 justify-end">
                          <div className="w-8 h-8 rounded-full flex-shrink-0"
                            style={{ background: "linear-gradient(135deg,#f97316,#ec4899)" }} />
                          <span className="text-sm font-semibold">Maria Jones</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {[["Détail invoice", "$10 630.80"], ["Entreprise", "$31 892.40"], ["Client", "$10 630.80"]].map(([l, v]) => (
                        <div key={l} className="rounded-xl p-3 border" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                          <p className="text-[10px] uppercase tracking-wide mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>{l}</p>
                          <p className="text-sm font-bold">{v}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl p-4 flex items-center justify-between border"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
                      <div className="flex gap-8">
                        {[["Sous-total", "$3 154", "white"], ["Taxes", "$0", "white"], ["Solde dû", "$3 154", "#ccff00"]].map(([l, v, c]) => (
                          <div key={l}>
                            <p className="text-[10px] uppercase tracking-wide mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>{l}</p>
                            <p className="text-lg font-black" style={{ fontFamily: "'Syne',sans-serif", color: c === "white" ? "inherit" : c }}>{v}</p>
                          </div>
                        ))}
                      </div>
                      <button className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                        style={{ background: "#ccff00", color: "#000" }}>
                        Payer →
                      </button>
                    </div>
                  </div>

                  {/* TASKS */}
                  <div className="rounded-2xl border flex flex-col"
                    style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
                    <div className="px-5 py-4 border-b flex items-center justify-between"
                      style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                      <span className="text-sm font-bold" style={{ fontFamily: "'Syne',sans-serif" }}>Tâches du jour</span>
                      <div className="flex items-center gap-1 text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                        <span>2/3</span>
                        <span>·</span>
                        <button style={{ color: "#ccff00" }}>Voir tout</button>
                      </div>
                    </div>
                    <div className="px-5 pb-3">
                      <TaskItem text="Vérifier les sauvegardes" duration="01h 30m" progress={100} date="30 Avr" done />
                      <TaskItem text="Revoir les logs sécurité" duration="06h 33m" progress={50} date="1 Jun" done={false} />
                      <TaskItem text="Envoyer invoice #404-002" duration="01h 30m" progress={10} date="3 Jun" done={false} />
                    </div>
                  </div>
                </div>

                {/* RIGHT COL: Activity + Calendar */}
                <div className="flex flex-col gap-4">
                  {/* Activity */}
                  <div className="rounded-2xl border p-5 flex flex-col gap-4"
                    style={{ background: "#111", borderColor: "rgba(255,255,255,0.07)" }}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold" style={{ fontFamily: "'Syne',sans-serif" }}>Activité Récente</span>
                      <button className="text-[11px]" style={{ color: "#ccff00" }}>Tout effacer</button>
                    </div>
                    <div className="space-y-4">
                      <ActivityItem time="Il y a 2 min" text="Backup automatique terminé" dotColor="#ccff00" />
                      <ActivityItem time="Il y a 15 min" text="Nouvel admin ajouté : Jean K." dotColor="#60a5fa" />
                      <ActivityItem time="Il y a 1h" text="Connexion échouée — IP 192.168.1.5" dotColor="#fbbf24" />
                      <ActivityItem time="Il y a 3h" text="Plugin dons v2.1 mis à jour" dotColor="#60a5fa" />
                    </div>
                  </div>

                  {/* Calendar */}
                  <MiniCalendar />
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}