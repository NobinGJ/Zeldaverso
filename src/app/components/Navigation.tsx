import { Link, useLocation } from "react-router";
import { Sword, Shield, Crown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export function Navigation() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-amber-900/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Sword className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400 group-hover:text-amber-300 transition-colors rotate-[-45deg]" />
              <div className="absolute inset-0 blur-xl bg-amber-400/30 group-hover:bg-amber-300/40 transition-all" />
            </div>
            <span className="text-lg sm:text-xl font-serif tracking-wider text-amber-50 group-hover:text-amber-200 transition-colors">
              Hyrule Community
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="flex items-center space-x-2 text-amber-100/80 hover:text-amber-200 transition-colors"
            >
              <Shield className="w-5 h-5" />
              <span>Games</span>
            </Link>

            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors"
              >
                <Crown className="w-5 h-5" />
                <span>Admin</span>
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-amber-100 hover:text-amber-200 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-amber-900/30 bg-slate-950/90 backdrop-blur-lg"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-amber-100/80 hover:text-amber-200 hover:bg-slate-800/50 transition-colors"
              >
                <Shield className="w-5 h-5" />
                <span>Games</span>
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-slate-800/50 transition-colors"
                >
                  <Crown className="w-5 h-5" />
                  <span>Admin</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
