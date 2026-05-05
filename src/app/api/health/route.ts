// src/app/api/health/route.ts
import { NextResponse } from "next/server";

// ── INTERFACE DES DONNÉES ─────────────────────────────────────────────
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

// ── HANDLER GET ───────────────────────────────────────────────────────
export async function GET() {
  try {
    // ── MOCK DATA (à remplacer par MySQL plus tard) ───────────────────
    // TODO: Connexion MySQL
    // import mysql from 'mysql2/promise';
    // const pool = mysql.createPool({
    //   host: process.env.DATABASE_HOST,
    //   user: process.env.DATABASE_USER,
    //   password: process.env.DATABASE_PASSWORD,
    //   database: process.env.DATABASE_NAME,
    // });
    // const [rows] = await pool.query('SELECT * FROM system_health ORDER BY created_at DESC LIMIT 1');

    const mockHealth: SystemHealthData = {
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

    return NextResponse.json(mockHealth, { status: 200 });
  } catch (error) {
    console.error("Erreur santé système:", error);
    return NextResponse.json(
      { error: "Impossible de récupérer les données" },
      { status: 500 }
    );
  }
}