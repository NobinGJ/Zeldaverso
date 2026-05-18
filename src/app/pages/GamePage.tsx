import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import {
  Download,
  BookOpen,
  Settings,
  Users,
  HelpCircle,
  AlertCircle,
  MessageCircle,
  ChevronLeft,
  Sparkles,
  Shield,
  Gamepad2,
} from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { useState } from "react";

const gameData: Record<string, any> = {
  "ocarina-of-time": {
    title: "The Legend of Zelda: Ocarina of Time",
    subtitle: "Master Quest Awaits",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWVkaWV2YWwlMjBjYXN0bGUlMjBhdG1vc3BoZXJpYyUyMGRhcmt8ZW58MXx8fHwxNzc5MTMwMzQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "emerald",
    description: "Journey through time to defeat Ganondorf and save Hyrule. Experience the legendary adventure that defined a generation.",
  },
  "majoras-mask": {
    title: "The Legend of Zelda: Majora's Mask",
    subtitle: "The Moon Falls in Three Days",
    image: "https://images.unsplash.com/photo-1637407082601-2689ab45a6a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwbXlzdGVyaW91cyUyMG1hZ2ljYWwlMjBmb3Jlc3R8ZW58MXx8fHwxNzc5MTMwMzQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "purple",
    description: "Relive the same three days over and over to prevent the moon from destroying Termina. A darker, more mysterious adventure awaits.",
  },
  "wind-waker": {
    title: "The Legend of Zelda: The Wind Waker",
    subtitle: "The Winds of Fortune Guide You",
    image: "https://images.unsplash.com/photo-1622970706525-e8e5770cd3dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW5zZXQlMjBvY2VhbiUyMHNhaWxpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzc5MTMwMzQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "cyan",
    description: "Set sail across the Great Sea to rescue your sister and discover the secrets beneath the waves.",
  },
  "twilight-princess": {
    title: "The Legend of Zelda: Twilight Princess",
    subtitle: "Light and Shadow Collide",
    image: "https://images.unsplash.com/photo-1621409581512-c2bea301a88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d2lsaWdodCUyMGRhcmslMjBmYW50YXN5JTIwbGFuZHNjYXBlJTIwbXlzdGljYWx8ZW58MXx8fHwxNzc5MTMwMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "orange",
    description: "Transform between human and wolf to save Hyrule from the Twilight Realm in this epic adventure.",
  },
};

const colorClasses: Record<string, any> = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    hover: "hover:bg-emerald-500/20",
    glow: "shadow-emerald-500/20",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    hover: "hover:bg-purple-500/20",
    glow: "shadow-purple-500/20",
  },
  cyan: {
    text: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    hover: "hover:bg-cyan-500/20",
    glow: "shadow-cyan-500/20",
  },
  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    hover: "hover:bg-orange-500/20",
    glow: "shadow-orange-500/20",
  },
};

export function GamePage() {
  const { gameId } = useParams<{ gameId: string }>();
  const game = gameId ? gameData[gameId] : null;
  const [activeSection, setActiveSection] = useState<string>("overview");

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-amber-200">Game not found</p>
      </div>
    );
  }

  const colors = colorClasses[game.color];

  return (
    <div className="relative min-h-screen">
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950" />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-serif text-amber-50 mb-4 tracking-wide">
              {game.title}
            </h1>
            <p className={`text-xl ${colors.text} flex items-center justify-center gap-2`}>
              <Sparkles className="w-5 h-5" />
              {game.subtitle}
            </p>
          </motion.div>
        </div>

        <Link
          to="/"
          className="absolute top-8 left-8 flex items-center gap-2 text-amber-100 hover:text-amber-200 transition-colors backdrop-blur-sm bg-slate-950/50 px-4 py-2 rounded-lg border border-amber-900/30"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Games
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <nav className="sticky top-24 space-y-2">
              {[
                { id: "overview", icon: BookOpen, label: "Overview" },
                { id: "installation", icon: Settings, label: "Installation" },
                { id: "multiplayer", icon: Users, label: "Online Play" },
                { id: "faq", icon: HelpCircle, label: "FAQ" },
                { id: "troubleshooting", icon: AlertCircle, label: "Troubleshooting" },
                { id: "downloads", icon: Download, label: "Downloads" },
                { id: "community", icon: MessageCircle, label: "Community" },
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeSection === section.id
                      ? `${colors.bg} ${colors.text} ${colors.border} border shadow-lg`
                      : "text-amber-100/60 hover:text-amber-100 hover:bg-slate-800/50"
                  }`}
                >
                  <section.icon className="w-5 h-5" />
                  <span>{section.label}</span>
                </button>
              ))}
            </nav>
          </aside>

          <main className="lg:col-span-3">
            <div className="space-y-12">
              <Section
                id="overview"
                title="Overview"
                icon={BookOpen}
                colors={colors}
                active={activeSection === "overview"}
              >
                <p className="text-amber-100/80 leading-relaxed mb-6">{game.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: Shield, label: "Preservation", desc: "Fan-made project" },
                    { icon: Users, label: "Multiplayer", desc: "Play with friends" },
                    { icon: Gamepad2, label: "Enhanced", desc: "Modern features" },
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-lg ${colors.bg} border ${colors.border} ${colors.hover} transition-colors`}
                    >
                      <feature.icon className={`w-8 h-8 ${colors.text} mb-2`} />
                      <h4 className="text-amber-50 font-semibold mb-1">{feature.label}</h4>
                      <p className="text-amber-100/60 text-sm">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section
                id="installation"
                title="Installation Guide"
                icon={Settings}
                colors={colors}
                active={activeSection === "installation"}
              >
                <ol className="space-y-4">
                  {[
                    "Download and install the emulator from the Downloads section",
                    "Extract the archive to your preferred location",
                    "Configure your controller settings in the emulator",
                    "Load the game ROM and verify it runs correctly",
                    "Apply the online multiplayer patch (see Online Play section)",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className={`flex-shrink-0 w-8 h-8 rounded-full ${colors.bg} ${colors.text} flex items-center justify-center font-semibold`}>
                        {i + 1}
                      </span>
                      <p className="text-amber-100/80 pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section
                id="multiplayer"
                title="Online Multiplayer Setup"
                icon={Users}
                colors={colors}
                active={activeSection === "multiplayer"}
              >
                <div className="space-y-6">
                  <div className={`p-6 rounded-lg ${colors.bg} border ${colors.border}`}>
                    <h4 className="text-amber-50 font-semibold mb-3 flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Server Connection
                    </h4>
                    <p className="text-amber-100/80 mb-4">
                      Connect to our community servers to play with others around the world.
                    </p>
                    <div className="bg-slate-950/50 p-4 rounded border border-amber-900/20 font-mono text-sm text-amber-200">
                      server.hyrule-community.net:7777
                    </div>
                  </div>

                  <div>
                    <h4 className="text-amber-50 font-semibold mb-3">Setup Steps:</h4>
                    <ul className="space-y-2 text-amber-100/80">
                      <li className="flex items-start gap-2">
                        <span className={colors.text}>•</span>
                        <span>Install the multiplayer patch from the Downloads section</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={colors.text}>•</span>
                        <span>Configure your in-game username</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={colors.text}>•</span>
                        <span>Enter the server address in the multiplayer menu</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={colors.text}>•</span>
                        <span>Join our Discord to coordinate play sessions</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Section>

              <Section
                id="faq"
                title="Frequently Asked Questions"
                icon={HelpCircle}
                colors={colors}
                active={activeSection === "faq"}
              >
                <div className="space-y-4">
                  {[
                    {
                      q: "Is this legal?",
                      a: "This is a preservation project. You should own the original game. We support the official releases.",
                    },
                    {
                      q: "What controllers are supported?",
                      a: "Any modern controller works including Xbox, PlayStation, and Nintendo controllers.",
                    },
                    {
                      q: "Can I play with friends on different platforms?",
                      a: "Yes! Our multiplayer system supports cross-platform play between all supported systems.",
                    },
                    {
                      q: "How many players can join?",
                      a: "Most games support 2-4 players simultaneously in co-op mode.",
                    },
                  ].map((faq, i) => (
                    <details
                      key={i}
                      className={`group rounded-lg border ${colors.border} ${colors.hover} transition-all`}
                    >
                      <summary className="cursor-pointer p-4 font-semibold text-amber-50 flex items-center justify-between">
                        {faq.q}
                        <ChevronLeft className="w-5 h-5 transition-transform group-open:rotate-[-90deg]" />
                      </summary>
                      <div className="px-4 pb-4 text-amber-100/80">{faq.a}</div>
                    </details>
                  ))}
                </div>
              </Section>

              <Section
                id="troubleshooting"
                title="Troubleshooting"
                icon={AlertCircle}
                colors={colors}
                active={activeSection === "troubleshooting"}
              >
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg border ${colors.border} bg-slate-900/50`}>
                    <h4 className={`${colors.text} font-semibold mb-2`}>Game won't launch</h4>
                    <p className="text-amber-100/80 text-sm">
                      Ensure you have the correct ROM version and the latest emulator build. Check the Discord for compatibility lists.
                    </p>
                  </div>

                  <div className={`p-4 rounded-lg border ${colors.border} bg-slate-900/50`}>
                    <h4 className={`${colors.text} font-semibold mb-2`}>Multiplayer connection issues</h4>
                    <p className="text-amber-100/80 text-sm">
                      Verify your firewall allows the emulator. Try port forwarding or using our Discord voice channels for direct connections.
                    </p>
                  </div>

                  <div className={`p-4 rounded-lg border ${colors.border} bg-slate-900/50`}>
                    <h4 className={`${colors.text} font-semibold mb-2`}>Performance problems</h4>
                    <p className="text-amber-100/80 text-sm">
                      Lower graphics settings, update GPU drivers, and close background applications. Check recommended specs in Discord.
                    </p>
                  </div>
                </div>
              </Section>

              <Section
                id="downloads"
                title="Downloads"
                icon={Download}
                colors={colors}
                active={activeSection === "downloads"}
              >
                <div className="space-y-4">
                  <p className="text-amber-100/60 text-sm italic">
                    Access requires Discord server membership. Join our community for download links.
                  </p>

                  <div className="space-y-3">
                    {[
                      { name: "Emulator (Latest)", version: "v2.4.1", size: "45 MB" },
                      { name: "Multiplayer Patch", version: "v1.8.0", size: "12 MB" },
                      { name: "HD Texture Pack", version: "v3.2.0", size: "2.1 GB" },
                      { name: "Controller Profiles", version: "v1.0.3", size: "1 MB" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-lg border ${colors.border} bg-slate-900/30 flex items-center justify-between`}
                      >
                        <div>
                          <h4 className="text-amber-50 font-medium">{item.name}</h4>
                          <p className="text-amber-100/60 text-sm">
                            {item.version} • {item.size}
                          </p>
                        </div>
                        <button
                          className={`px-4 py-2 rounded-lg ${colors.bg} ${colors.text} ${colors.hover} border ${colors.border} transition-colors flex items-center gap-2 text-sm`}
                        >
                          <Download className="w-4 h-4" />
                          Get Link
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </Section>

              <Section
                id="community"
                title="Community & Support"
                icon={MessageCircle}
                colors={colors}
                active={activeSection === "community"}
              >
                <div className="space-y-6">
                  <div className={`p-6 rounded-lg ${colors.bg} border ${colors.border}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <MessageCircle className={`w-8 h-8 ${colors.text}`} />
                      <div>
                        <h4 className="text-amber-50 font-semibold">Join Our Discord</h4>
                        <p className="text-amber-100/60 text-sm">Get help, find players, and stay updated</p>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors">
                      Join Discord Server
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg border border-amber-900/20 bg-slate-900/30">
                      <h4 className="text-amber-50 font-semibold mb-2">Active Players</h4>
                      <p className={`text-3xl ${colors.text} font-bold`}>1,247</p>
                      <p className="text-amber-100/60 text-sm">Online now</p>
                    </div>

                    <div className="p-4 rounded-lg border border-amber-900/20 bg-slate-900/30">
                      <h4 className="text-amber-50 font-semibold mb-2">Community Size</h4>
                      <p className={`text-3xl ${colors.text} font-bold`}>28.5K</p>
                      <p className="text-amber-100/60 text-sm">Total members</p>
                    </div>
                  </div>
                </div>
              </Section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function Section({
  id,
  title,
  icon: Icon,
  colors,
  active,
  children,
}: {
  id: string;
  title: string;
  icon: any;
  colors: any;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: active ? 1 : 0.5, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`scroll-mt-24 ${active ? '' : 'pointer-events-none'}`}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${colors.bg} ${colors.text}`}>
          <Icon className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-serif text-amber-50">{title}</h2>
      </div>

      <div className="bg-slate-900/30 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6 md:p-8">
        {children}
      </div>
    </motion.section>
  );
}
