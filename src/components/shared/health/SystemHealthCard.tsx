// src/components/shared/health/SystemHealthCard.tsx
"use client";

import { useState, useEffect } from "react";
import { Cpu, HardDrive, Wifi, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";

// ── TYPES ──────────────────────────────────────────────────────────────
export interface SystemHealthData {
  uptime: string;
  cpu: string;
  ram: string;
  storage: string;
  activeAdmins: number;
  lastLogin: string;
  alerts: Array<{
    id: string;
    type: "security" | "performance" | "info";
    message: string;
    timestamp: string;
  }>;
  status: "healthy" | "warning" | "critical";
}

interface SystemHealthCardProps {
  compact?: boolean; // true = version mobile, false = version desktop
}

// ── SOUS-COMPOSANT : StatItem ─────────────────────────────────────────
function StatItem({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(255,255,255,0.06)", color }}
      >
        {icon}
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>
          {label}
        </p>
        <p className="text-sm font-bold" style={{ color: "rgba(255,255,255,0.88)" }}>
          {value}
        </p>
      </div>
    </div>
  );
}

// ── SOUS-COMPOSANT : AlertItem ────────────────────────────────────────
function AlertItem({
  type,
  message,
  timestamp,
}: {
  type: "security" | "performance" | "info";
  message: string;
  timestamp: string;
}) {
  const config = {
    security: { color: "#fbbf24", icon: <AlertTriangle size={14} /> },
    performance: { color: "#60a5fa", icon: <Cpu size={14} /> },
    info: { color: "#4ade80", icon: <CheckCircle size={14} /> },
  };
  const { color, icon } = config[type];

  return (
    <div className="flex items-start gap-2.5 py-2">
      <div className="mt-0.5" style={{ color }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[12px] leading-snug" style={{ color: "rgba(255,255,255,0.7)" }}>
          {message}
        </p>
        <p className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
          {timestamp}
        </p>
      </div>
    </div>
  );
}

// ── COMPOSANT PRINCIPAL ───────────────────────────────────────────────
export default function SystemHealthCard({ compact = false }: SystemHealthCardProps) {
  const [health, setHealth] = useState<SystemHealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ── FETCH DES DONNÉES ───────────────────────────────────────────────
  useEffect(() => {
    const fetchHealth = async () => {
      try {
        // TODO: Appel API réel vers /api/health
        // const res = await fetch("/api/health");
        // if (!res.ok) throw new Error("Erreur HTTP");
        // const data = await res.json();
        // setHealth(data);

        // ── MOCK DATA (pour le développement) ─────────────────────────
        const mockData: SystemHealthData = {
          uptime: "99.9%",
          cpu: "34%",
          ram: "61%",
          storage: "48%",
          activeAdmins: 2,
          lastLogin: "Il y a 15 min",
          alerts: [
            {
              id: "1",
              type: "info",
              message: "Backup automatique terminé avec succès",
              timestamp: "Il y a 2 min",
            },
            {
              id: "2",
              type: "security",
              message: "Connexion échouée — IP 192.168.1.5 bloquée",
              timestamp: "Il y a 1h",
            },
          ],
          status: "healthy",
        };

        // Simulation délai réseau
        setTimeout(() => {
          setHealth(mockData);
          setLoading(false);
        }, 600);
      } catch (err) {
        console.error("Erreur chargement santé système:", err);
        setError("Impossible de charger les données");
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  // ── ÉTAT : LOADING ─────────────────────────────────────────────────
  if (loading) {
    return (
      <div
        className={`rounded-2xl border flex items-center justify-center ${compact ? "h-32" : "h-48"}`}
        style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
      >
        <Loader2 className="animate-spin" size={20} style={{ color: "#ccff00" }} />
      </div>
    );
  }

  // ── ÉTAT : ERREUR ──────────────────────────────────────────────────
  if (error || !health) {
    return (
      <div
        className={`rounded-2xl border flex items-center justify-center ${compact ? "h-32" : "h-48"}`}
        style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
      >
        <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          Données indisponibles
        </span>
      </div>
    );
  }

  // ── VERSION COMPACTE (Mobile) ──────────────────────────────────────
  if (compact) {
    return (
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
      >
        {/* Header avec statut */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <span className="text-xs font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>
            Santé Système
          </span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
            style={{
              background:
                health.status === "healthy"
                  ? "rgba(74, 222, 128, 0.12)"
                  : health.status === "warning"
                  ? "rgba(251, 191, 36, 0.12)"
                  : "rgba(248, 113, 113, 0.12)",
              color:
                health.status === "healthy"
                  ? "#4ade80"
                  : health.status === "warning"
                  ? "#fbbf24"
                  : "#f87171",
            }}
          >
            {health.status === "healthy" ? "Sain" : health.status === "warning" ? "Alerte" : "Critique"}
          </span>
        </div>

        {/* Stats en grille 2x2 */}
        <div className="px-4 py-3 grid grid-cols-2 gap-3">
          <StatItem icon={<Wifi size={14} />} label="Uptime" value={health.uptime} color="#ccff00" />
          <StatItem icon={<Cpu size={14} />} label="CPU" value={health.cpu} color="#60a5fa" />
          <StatItem icon={<HardDrive size={14} />} label="RAM" value={health.ram} color="#a78bfa" />
          <StatItem icon={<HardDrive size={14} />} label="Stockage" value={health.storage} color="#4ade80" />
        </div>
      </div>
    );
  }

  // ── VERSION COMPLÈTE (Desktop) ─────────────────────────────────────
  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 border-b flex items-center justify-between"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        <span className="text-sm font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>
          Santé Système
        </span>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide"
          style={{
            background:
              health.status === "healthy"
                ? "rgba(74, 222, 128, 0.12)"
                : health.status === "warning"
                ? "rgba(251, 191, 36, 0.12)"
                : "rgba(248, 113, 113, 0.12)",
            color:
              health.status === "healthy"
                ? "#4ade80"
                : health.status === "warning"
                ? "#fbbf24"
                : "#f87171",
          }}
        >
          {health.status === "healthy" ? "Système Sain" : health.status === "warning" ? "Attention" : "Critique"}
        </span>
      </div>

      {/* Contenu principal */}
      <div className="p-5 grid gap-5" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {/* Colonne gauche : Stats */}
        <div className="space-y-4">
          <StatItem icon={<Wifi size={16} />} label="Uptime mensuel" value={health.uptime} color="#ccff00" />
          <StatItem icon={<Cpu size={16} />} label="Usage CPU moyen" value={health.cpu} color="#60a5fa" />
          <StatItem icon={<HardDrive size={16} />} label="Mémoire RAM utilisée" value={health.ram} color="#a78bfa" />
          <StatItem icon={<HardDrive size={16} />} label="Stockage utilisé" value={health.storage} color="#4ade80" />
        </div>

        {/* Colonne droite : Alertes récentes */}
        <div>
          <p className="text-xs font-semibold mb-3 uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>
            Alertes récentes
          </p>
          <div className="space-y-1">
            {health.alerts.slice(0, 3).map((alert) => (
              <AlertItem key={alert.id} type={alert.type} message={alert.message} timestamp={alert.timestamp} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div
        className="px-5 py-3 border-t text-[11px] flex items-center justify-between"
        style={{ borderColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.3)" }}
      >
        <span>
          Admins actifs : <strong style={{ color: "rgba(255,255,255,0.7)" }}>{health.activeAdmins}</strong>
        </span>
        <span>
          Dernière connexion : <strong style={{ color: "rgba(255,255,255,0.7)" }}>{health.lastLogin}</strong>
        </span>
      </div>
    </div>
  );
}