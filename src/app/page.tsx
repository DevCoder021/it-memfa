import { redirect } from "next/navigation";
import { getToken } from "next-auth/jwt";
import { cookies } from "next/headers";
import DeviceDetector from "@/components/shared/DeviceDetector";

export default async function Home() {
  // Récupérer le token via les cookies
  const cookieStore = await cookies();
  const tokenStr = cookieStore.get("next-auth.session-token")?.value;

  // Si pas de session, rediriger vers le login approprié
  if (!tokenStr) {
    // On ne peut pas faire de détection user-agent côté serveur facilement
    // On redirige vers une page intermédiaire de détection
    redirect("/device-check");
  }

  // Si connecté, afficher le dashboard
  return <DeviceDetector />;
}