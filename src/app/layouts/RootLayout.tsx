import { Outlet } from "react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ParticleBackground } from "../components/ParticleBackground";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-amber-50">
      <ParticleBackground />
      <Navigation />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
