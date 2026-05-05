"use client";
import { useState } from "react";
import { signOut } from "next-auth/react";
import {
  Home, Activity, Settings, Bell, Server, Database,
  Shield, Zap, ChevronRight, Search, MoreHorizontal,
  TrendingUp, Cpu, HardDrive, Wifi, AlertTriangle,
  CheckCircle, Clock, Users, Lock, Eye, RefreshCw, LogOut, Loader2
} from "lucide-react";
import SystemHealthCard from "@/components/shared/health/SystemHealthCard"; // <--- AJOUT

// ─── TYPES ───────────────────────────────────────────────────────────────────
interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}
interface StatRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
  rightEl?: React.ReactNode;
}
interface ActivityRowProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  sub: string;
  time: string;
  status?: "ok" | "warn" | "info";
}
interface SectionHeaderProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────
function NavItem({ icon, label, active = false, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 transition-all active:scale-95"
      style={{ color: active ? "#ccff00" : "rgba(255,255,255,0.3)" }}
    >
      <div
        className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all"
        style={{ background: active ? "rgba(204,255,0,0.12)" : "transparent" }}
      >
        {icon}
      </div>
      <span className="text-[10px] font-semibold tracking-wide">{label}</span>
    </button>
  );
}

function SectionHeader({ title, action, onAction }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3 px-5">
      <h3
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'Syne', sans-serif" }}
      >
        {title}
      </h3>
      {action && (
        <button
          onClick={onAction}
          className="text-xs font-semibold"
          style={{ color: "#ccff00" }}
        >
          {action}
        </button>
      )}
    </div>
  );
}

function StatRow({ icon, label, value, sub, accent = false, rightEl }: StatRowProps) {
  return (
    <div
      className="flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all active:scale-[0.99]"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: accent ? "rgba(204,255,0,0.12)" : "rgba(255,255,255,0.06)",
          color: accent ? "#ccff00" : "rgba(255,255,255,0.5)",
        }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">{label}</p>
        {sub && (
          <p className="text-[11px] mt-0.5 truncate" style={{ color: "rgba(255,255,255,0.35)" }}>
            {sub}
          </p>
        )}
      </div>
      {rightEl ?? (
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className="text-sm font-bold"
            style={{ color: accent ? "#ccff00" : "rgba(255,255,255,0.7)" }}
          >
            {value}
          </span>
          <ChevronRight size={14} style={{ color: "rgba(255,255,255,0.2)" }} />
        </div>
      )}
    </div>
  );
}

function ActivityRow({ icon, iconBg, title, sub, time, status }: ActivityRowProps) {
  const statusColor =
    status === "ok" ? "#ccff00" :
      status === "warn" ? "#fbbf24" :
        "#60a5fa";
  return (
    <div
      className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border active:scale-[0.99] transition-all"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: iconBg }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">{title}</p>
        <p className="text-[11px] mt-0.5 truncate" style={{ color: "rgba(255,255,255,0.38)" }}>
          {sub}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>{time}</p>
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: statusColor }}
        />
      </div>
    </div>
  );
}

function ProgressBar({ value, color = "#ccff00" }: { value: number; color?: string }) {
  return (
    <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${value}%`, background: color }}
      />
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function MobileDashboard() {
  const [activeTab, setActiveTab] = useState<"home" | "logs" | "config">("home");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Syne:wght@700;800&display=swap'); * { -webkit-tap-highlight-color: transparent; } :root { color-scheme: dark; }`}</style>
      <div
        className="flex flex-col min-h-screen pb-28"
        style={{
          background: "#09090b",
          color: "rgba(255,255,255,0.9)",
          fontFamily: "'DM Sans', sans-serif",
          maxWidth: 430,
          margin: "0 auto",
        }}
      >

        {/* ── STATUS BAR MOCK ─────────────────────────────────────────────── */}
        <div
          className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold flex-shrink-0"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Wifi size={11} />
            <span>●●●●</span>
            <span>100%</span>
          </div>
        </div>

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <header
          className="sticky top-0 z-20 px-5 py-3 flex items-center justify-between"
          style={{
            background: "rgba(9,9,11,0.92)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "#ccff00" }}
            >
              <span
                className="text-xs font-black"
                style={{ fontFamily: "'Syne', sans-serif", color: "#000" }}
              >
                M
              </span>
            </div>
            <span className="font-bold text-base" style={{ fontFamily: "'Syne', sans-serif" }}>
              IT-MEMFA
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <Search size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>
            
            {/* Bouton Déconnexion Mobile */}
            <button 
              onClick={handleLogout}
              disabled={loggingOut}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
              style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}
            >
              {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
            </button>
          </div>
        </header>

        {/* ── SCROLLABLE CONTENT ──────────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto">

          {/* HERO GREETING */}
          <div className="px-5 pt-6 pb-5">
            <p
              className="text-xs uppercase tracking-widest mb-1"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Jeudi, 30 Avril 2026
            </p>
            <h1
              className="font-black leading-[1.15]"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 30 }}
            >
              Système{"  "}
              <span
                className="inline-flex items-center gap-1"
                style={{ color: "#ccff00" }}
              >
                Sain
              </span>{"  "}
              🛡️{"\n "}
              Tout va bien.
            </h1>
            <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.38)" }}>
              Aucune alerte active · Dernière vérif il y a 2 min
            </p>
          </div>

          {/* BIG HERO CARD */}
          <div className="px-5 mb-5">
            <div
              className="relative rounded-3xl p-6 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #161616 0%, #0f0f0f 100%)",
                border: "1px solid rgba(204,255,0,0.15)",
              }}
            >
              {/* Glow */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: "rgba(204,255,0,0.08)", filter: "blur(32px)" }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#ccff00" }}
                  />
                  <span
                    className="text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: "#ccff00" }}
                  >
                    Uptime ce mois
                  </span>
                </div>
                <div className="flex items-end gap-3 mb-3">
                  <span
                    className="font-black"
                    style={{ fontFamily: "'Syne', sans-serif", fontSize: 52, lineHeight: 1, color: "#ccff00" }}
                  >
                    99.9
                  </span>
                  <span
                    className="text-2xl font-bold pb-1"
                    style={{ color: "rgba(204,255,0,0.6)" }}
                  >
                    %
                  </span>
                </div>
                <ProgressBar value={99.9} />
                <div className="flex items-center justify-between mt-3">
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                    3 serveurs actifs · 0 incident
                  </p>
                  <button
                    className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl"
                    style={{ background: "rgba(204,255,0,0.1)", color: "#ccff00" }}
                  >
                    <RefreshCw size={11} />
                    Sync
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* AUTOFILL-LIKE PROMO CARD */}
          <div className="px-5 mb-6">
            <div
              className="flex items-center gap-4 p-4 rounded-2xl border"
              style={{
                background: "rgba(255,255,255,0.03)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(204,255,0,0.1)" }}
              >
                <Shield size={22} style={{ color: "#ccff00" }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">Sentinel actif</p>
                <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>
                  Surveillance avancée des accès
                </p>
              </div>
              <ChevronRight size={16} style={{ color: "rgba(255,255,255,0.2)" }} />
            </div>
          </div>

          {/* QUICK STATS */}
          <SectionHeader title="Performances" action="Voir tout" />
          <div className="px-5 space-y-2.5 mb-6">
            <StatRow
              icon={<Cpu size={18} />}
              label="CPU"
              value="34%"
              sub="Usage moyen — normal"
              accent
              rightEl={
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className="text-sm font-bold" style={{ color: "#ccff00" }}>34%</span>
                  <div className="w-16">
                    <ProgressBar value={34} />
                  </div>
                </div>
              }
            />
            <StatRow
              icon={<HardDrive size={18} />}
              label="Mémoire RAM"
              value="61%"
              sub="4.9 Go / 8 Go utilisés"
              rightEl={
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className="text-sm font-bold" style={{ color: "#60a5fa" }}>61%</span>
                  <div className="w-16">
                    <ProgressBar value={61} color="#60a5fa" />
                  </div>
                </div>
              }
            />
            <StatRow
              icon={<Database size={18} />}
              label="Stockage"
              value="48%"
              sub="240 Go / 500 Go utilisés"
              rightEl={
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className="text-sm font-bold" style={{ color: "#a78bfa" }}>48%</span>
                  <div className="w-16">
                    <ProgressBar value={48} color="#a78bfa" />
                  </div>
                </div>
              }
            />
          </div>

          {/* ── NOUVELLE CARTE SANTÉ SYSTÈME (MODULE 1 - Compact) ─────────── */}
          {/* Remplace la section statique "Santé Système" */}
          <SectionHeader title="Santé Système" />
          <div className="px-5 mb-6">
             <SystemHealthCard compact />
          </div>
          {/* Fin nouvelle carte */}

          {/* RECENT ACTIVITY */}
          <SectionHeader title="Activité Récente" action="Tout voir" />
          <div className="px-5 space-y-2.5 mb-8">
            <ActivityRow
              icon={<CheckCircle size={17} style={{ color: "#ccff00" }} />}
              iconBg="rgba(204,255,0,0.1)"
              title="Backup automatique"
              sub="Terminé avec succès"
              time="2 min"
              status="ok"
            />
            <ActivityRow
              icon={<Users size={17} style={{ color: "#60a5fa" }} />}
              iconBg="rgba(96,165,250,0.1)"
              title="Nouvel admin ajouté"
              sub="Jean K. — rôle éditeur"
              time="15 min"
              status="info"
            />
            <ActivityRow
              icon={<AlertTriangle size={17} style={{ color: "#fbbf24" }} />}
              iconBg="rgba(251,191,36,0.1)"
              title="Connexion échouée"
              sub="IP : 192.168.1.5 bloquée"
              time="1h"
              status="warn"
            />
            <ActivityRow
              icon={<Zap size={17} style={{ color: "#a78bfa" }} />}
              iconBg="rgba(167,139,250,0.1)"
              title="Plugin dons v2.1"
              sub="Mise à jour déployée"
              time="3h"
              status="info"
            />
          </div>

        </main>

        {/* ── BOTTOM NAV ──────────────────────────────────────────────────── */}
        <nav
          className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-4 pt-3 pb-6 z-50"
          style={{
            background: "rgba(9,9,11,0.95)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            maxWidth: 430,
            margin: "0 auto",
          }}
        >
          <NavItem
            icon={<Home size={20} />}
            label="Accueil"
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
          />
          <NavItem
            icon={<Activity size={20} />}
            label="Logs"
            active={activeTab === "logs"}
            onClick={() => setActiveTab("logs")}
          />
          <NavItem
            icon={<Settings size={20} />}
            label="Config"
            active={activeTab === "config"}
            onClick={() => setActiveTab("config")}
          />
        </nav>

      </div>
    </>
  );
}