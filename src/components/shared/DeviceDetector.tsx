"use client";

import { useState, useEffect } from "react";
import DesktopDashboard from "../desktop/DesktopDashboard";
import MobileDashboard from "../mobile/MobileDashboard";

export default function DeviceDetector() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const isMobileDevice = mobileRegex.test(userAgent) || window.innerWidth <= 768;
      setIsMobile(isMobileDevice);
    };

    checkDevice();
    setMounted(true);

    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#09090b]">
        <div className="text-[#ccff00] font-display font-bold text-xl">
          Chargement...
        </div>
      </div>
    );
  }

  return isMobile ? <MobileDashboard /> : <DesktopDashboard />;
}