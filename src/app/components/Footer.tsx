import { MessageCircle, Heart, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-amber-900/30 bg-gradient-to-b from-slate-950 to-black">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(251 191 36 / 0.15) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-amber-400 font-serif text-lg mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Community Hub
            </h3>
            <p className="text-amber-100/60 text-sm leading-relaxed">
              A fan-made preservation project dedicated to keeping the magic of Hyrule alive through online multiplayer experiences.
            </p>
          </div>

          <div>
            <h3 className="text-amber-400 font-serif text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-amber-100/60 hover:text-amber-200 transition-colors">Setup Guides</a></li>
              <li><a href="#" className="text-amber-100/60 hover:text-amber-200 transition-colors">Troubleshooting</a></li>
              <li><a href="#" className="text-amber-100/60 hover:text-amber-200 transition-colors">FAQ</a></li>
              <li><a href="#" className="text-amber-100/60 hover:text-amber-200 transition-colors">Community Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-amber-400 font-serif text-lg mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Join Our Discord
            </h3>
            <p className="text-amber-100/60 text-sm mb-4">
              Get support, find players, and connect with fellow adventurers.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Join Discord
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-amber-900/20 text-center text-amber-100/40 text-sm flex items-center justify-center gap-2">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          <span>by fans, for fans</span>
        </div>
      </div>
    </footer>
  );
}
