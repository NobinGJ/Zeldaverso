import { Link } from "react-router";
import { motion } from "motion/react";
import { Home, Compass } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="relative mb-8">
          <Compass className="w-24 h-24 text-amber-400 mx-auto animate-spin" style={{ animationDuration: '8s' }} />
          <div className="absolute inset-0 blur-2xl bg-amber-400/20" />
        </div>

        <h1 className="text-6xl font-serif text-amber-50 mb-4">404</h1>
        <p className="text-2xl text-amber-200/80 mb-2">Lost in the Lost Woods</p>
        <p className="text-amber-100/60 mb-8 max-w-md mx-auto">
          The path you seek does not exist in this realm. Perhaps the winds have led you astray.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition-colors"
        >
          <Home className="w-5 h-5" />
          Return to Hyrule
        </Link>
      </motion.div>
    </div>
  );
}
