import { GameCard } from "../components/GameCard";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

const games = [
  {
    id: "ocarina-of-time",
    title: "Ocarina of Time",
    subtitle: "The Legend Begins",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWVkaWV2YWwlMjBjYXN0bGUlMjBhdG1vc3BoZXJpYyUyMGRhcmt8ZW58MXx8fHwxNzc5MTMwMzQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "emerald",
  },
  {
    id: "majoras-mask",
    title: "Majora's Mask",
    subtitle: "72 Hours Remain",
    image: "https://images.unsplash.com/photo-1637407082601-2689ab45a6a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwbXlzdGVyaW91cyUyMG1hZ2ljYWwlMjBmb3Jlc3R8ZW58MXx8fHwxNzc5MTMwMzQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "purple",
  },
  {
    id: "wind-waker",
    title: "The Wind Waker",
    subtitle: "Set Sail for Adventure",
    image: "https://images.unsplash.com/photo-1622970706525-e8e5770cd3dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW5zZXQlMjBvY2VhbiUyMHNhaWxpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzc5MTMwMzQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "cyan",
  },
  {
    id: "twilight-princess",
    title: "Twilight Princess",
    subtitle: "Embrace the Shadows",
    image: "https://images.unsplash.com/photo-1621409581512-c2bea301a88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d2lsaWdodCUyMGRhcmslMjBmYW50YXN5JTIwbGFuZHNjYXBlJTIwbXlzdGljYWx8ZW58MXx8fHwxNzc5MTMwMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "orange",
  },
];

export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgb(251 191 36 / 0.05) 0%, transparent 50%)`,
        }} />
      </div>

      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-amber-900/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-serif text-amber-50 tracking-wide">
              The Realm of Hyrule
            </h1>
            <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <p className="text-xl text-amber-200/80 font-light max-w-2xl mx-auto">
            Choose your adventure and embark on legendary quests with friends across the land
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {games.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
    </div>
  );
}
