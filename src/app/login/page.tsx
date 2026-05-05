"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { Shield, Eye, EyeOff, AlertCircle, Loader2, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Détection appareil
  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const mobile = mobileRegex.test(userAgent) || window.innerWidth <= 768;
      setIsMobile(mobile);
    };

    checkDevice();
    setMounted(true);

    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (result?.error) {
      setError("Email ou mot de passe incorrect. Accès refusé.");
    } else {
      window.location.href = "/";
    }
  };

  // Loading initial
  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: "#09090b" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-2 border-t-[#ccff00] rounded-full animate-spin" />
          <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
            Chargement...
          </span>
        </div>
      </div>
    );
  }

  // ── VERSION MOBILE (Design adapté : Header sur fond, Carte blanche pure) ──────────────────────────────
  if (isMobile) {
    return (
      <main
        className="flex min-h-screen flex-col items-center overflow-hidden relative"
        style={{ background: "#09090b" }}
      >
        {/* ── BLOBS ANIMÉS (Fond coloré) ───────────────────────────────── */}
        <style>{`
          @keyframes floatBlob1 {
            0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
            33% { transform: translate(30px, -40px) scale(1.15) rotate(120deg); }
            66% { transform: translate(-20px, 30px) scale(0.9) rotate(240deg); }
          }
          @keyframes floatBlob2 {
            0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
            33% { transform: translate(-25px, 35px) scale(0.95) rotate(-120deg); }
            66% { transform: translate(35px, -25px) scale(1.1) rotate(-240deg); }
          }
          @keyframes floatBlob3 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(20px, 20px) scale(1.05); }
          }
          @keyframes slideUpSmooth {
            0% { 
              transform: translateY(60px) scale(0.98); 
              opacity: 0; 
              filter: blur(10px);
            }
            100% { 
              transform: translateY(0) scale(1); 
              opacity: 1;
              filter: blur(0);
            }
          }
          .blob-1 { animation: floatBlob1 12s infinite ease-in-out; }
          .blob-2 { animation: floatBlob2 14s infinite ease-in-out reverse; }
          .blob-3 { animation: floatBlob3 16s infinite ease-in-out; }
          .card-slide { 
            animation: slideUpSmooth 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            animation-delay: 0.1s;
          }
        `}</style>

        {/* Blob 1 (Neon) */}
        <div
          className="blob-1 absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-40 blur-[80px]"
          style={{ background: "#ccff00" }}
        />
        {/* Blob 2 (Violet) */}
        <div
          className="blob-2 absolute top-20 -right-24 w-56 h-56 rounded-full opacity-25 blur-[70px]"
          style={{ background: "#a78bfa" }}
        />
        {/* Blob 3 (Blue) */}
        <div
          className="blob-3 absolute bottom-32 left-16 w-64 h-64 rounded-full opacity-20 blur-[60px]"
          style={{ background: "#60a5fa" }}
        />

        {/* ─ HEADER (Sur le fond coloré) ───────────────────────────────── */}
        <div className="relative z-10 flex flex-col items-center pt-16 pb-8 px-6 w-full max-w-[430px]">
          {/* Logo M */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
            style={{ 
              background: "#ccff00",
              boxShadow: "0 8px 30px rgba(204,255,0,0.3)"
            }}
          >
            <span className="text-2xl font-black" style={{ fontFamily: "'Syne', sans-serif", color: "#000" }}>
              M
            </span>
          </div>

          <h1
            className="text-3xl font-black tracking-tight text-center mb-2"
            style={{ fontFamily: "'Syne', sans-serif", color: "rgba(255,255,255,0.95)" }}
          >
            Login Here
          </h1>
          <p className="text-xs text-center mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
            Accès Super Admin • IT-MEMFA
          </p>

          {/* Bon retour section */}
          <div className="text-center">
            <h2 className="text-xl font-bold mb-2" style={{ color: "rgba(255,255,255,0.9)" }}>
              Bon retour 👋
            </h2>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              Connectez-vous à votre espace admin
            </p>
          </div>
        </div>

        {/* ── CARTE BLANCHE (Uniquement formulaire) ─────────────────────── */}
        <div
          className="card-slide relative z-20 w-full max-w-[430px] rounded-t-[2.5rem] p-6 pb-10 mx-auto"
          style={{
            background: "rgba(255, 255, 255, 0.97)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderBottom: "none",
            minHeight: "55vh",
            boxShadow: "0 -20px 60px rgba(0,0,0,0.4), 0 -2px 10px rgba(0,0,0,0.1)",
          }}
        >
          {/* Message d'erreur */}
          {error && (
            <div
              className="flex items-center gap-2 p-3 rounded-xl mb-5"
              style={{ background: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.25)" }}
            >
              <AlertCircle size={14} style={{ color: "#f87171" }} />
              <span className="text-xs font-medium" style={{ color: "#f87171" }}>
                {error}
              </span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-5 mt-2">
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 rounded-2xl outline-none transition-all focus:border-[#ccff00] focus:ring-2 focus:ring-[#ccff00]/20 text-sm font-medium"
                  placeholder="Email"
                  style={{
                    background: "rgba(245,245,245,0.9)",
                    border: "1.5px solid rgba(0,0,0,0.08)",
                    color: "#111",
                  }}
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 rounded-2xl outline-none transition-all focus:border-[#ccff00] focus:ring-2 focus:ring-[#ccff00]/20 text-sm font-medium pr-12"
                  placeholder="Password"
                  style={{
                    background: "rgba(245,245,245,0.9)",
                    border: "1.5px solid rgba(0,0,0,0.08)",
                    color: "#111",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors hover:bg-black/5"
                >
                  {showPassword ? (
                    <EyeOff size={18} style={{ color: "rgba(0,0,0,0.35)" }} />
                  ) : (
                    <Eye size={18} style={{ color: "rgba(0,0,0,0.35)" }} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl font-bold text-sm transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-lg shadow-[#ccff00]/25"
              style={{ 
                background: "#111", 
                color: "#fff",
              }}
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <span className="flex items-center gap-2">
                  Se connecter
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>

          {/* Footer & Liens */}
          <div className="flex flex-col items-center mt-8 space-y-4">
            <div className="flex items-center gap-3 w-full justify-center">
              <div className="h-px flex-1" style={{ background: "rgba(0,0,0,0.1)" }} />
              <span className="text-xs font-medium" style={{ color: "rgba(0,0,0,0.35)" }}>ou</span>
              <div className="h-px flex-1" style={{ background: "rgba(0,0,0,0.1)" }} />
            </div>

            <button className="text-sm font-semibold underline underline-offset-4 transition-colors hover:text-[#ccff00] hover:no-underline" 
              style={{ color: "rgba(0,0,0,0.5)" }}>
              Mot de passe oublié ?
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] mt-2" style={{ color: "rgba(0,0,0,0.3)" }}>
              <Shield size={10} />
              <span>Session chiffrée • Accès réservé</span>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ─ VERSION DESKTOP (Inchangée) ─────────────────────────────────────────────────────
  return (
    <main className="flex min-h-screen items-center justify-center px-4" style={{ background: "#09090b" }}>
      <div className="w-full max-w-md rounded-3xl border p-8" style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#ccff00" }}>
            <span className="text-xl font-black" style={{ fontFamily: "'Syne', sans-serif", color: "#000" }}>M</span>
          </div>
          <h1 className="text-2xl font-black text-center" style={{ fontFamily: "'Syne', sans-serif", color: "rgba(255,255,255,0.9)" }}>
            Super Admin
          </h1>
          <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
            Accès réservé • Authentification sécurisée
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl mb-4"
            style={{ background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)" }}>
            <AlertCircle size={16} style={{ color: "#f87171" }} />
            <span className="text-xs font-medium" style={{ color: "#f87171" }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>
              EMAIL ADMIN
            </label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:border-[#ccff00]"
              placeholder="admin@it-memfa.org"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }} />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>
              MOT DE PASSE
            </label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} required value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border outline-none transition-all focus:border-[#ccff00] pr-10"
                placeholder="••••••••••••"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/5 transition-all">
                {showPassword ? <EyeOff size={16} style={{ color: "rgba(255,255,255,0.4)" }} /> : <Eye size={16} style={{ color: "rgba(255,255,255,0.4)" }} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ background: "#ccff00", color: "#000" }}>
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Shield size={18} />}
            {loading ? "Vérification..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
          <Shield size={12} />
          <span>Session chiffrée • Accès Super Admin uniquement</span>
        </div>
      </div>
    </main>
  );
}