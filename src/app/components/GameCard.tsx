import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";
import { useState } from "react";

interface GameCardProps {
  game: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    color: string;
  };
  index: number;
}

const colorStyles: Record<string, { glow: string; border: string; text: string }> = {
  emerald: {
    glow: "group-hover:shadow-emerald-500/50",
    border: "group-hover:border-emerald-500/50",
    text: "text-emerald-400",
  },
  purple: {
    glow: "group-hover:shadow-purple-500/50",
    border: "group-hover:border-purple-500/50",
    text: "text-purple-400",
  },
  cyan: {
    glow: "group-hover:shadow-cyan-500/50",
    border: "group-hover:border-cyan-500/50",
    text: "text-cyan-400",
  },
  orange: {
    glow: "group-hover:shadow-orange-500/50",
    border: "group-hover:border-orange-500/50",
    text: "text-orange-400",
  },
};

export function GameCard({ game, index }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const styles = colorStyles[game.color] || colorStyles.emerald;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        to={`/game/${game.id}`}
        className="group block relative overflow-hidden rounded-2xl border border-amber-900/30 bg-slate-900/50 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`absolute inset-0 shadow-2xl transition-all duration-500 ${styles.glow}`} />

        <div className="relative h-80 overflow-hidden">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <ImageWithFallback
              src={game.image}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/95" />

          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: [0, 1, 0], y: -100 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className={`absolute w-1 h-1 rounded-full ${styles.text.replace('text-', 'bg-')}`}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: '100%',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <div className="relative p-6 border-t border-amber-900/30">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-serif text-amber-50 mb-2 group-hover:text-amber-200 transition-colors">
                {game.title}
              </h3>
              <p className={`text-sm ${styles.text} flex items-center gap-2`}>
                <Sparkles className="w-4 h-4" />
                {game.subtitle}
              </p>
            </div>

            <motion.div
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
              className={`${styles.text}`}
            >
              <ArrowRight className="w-6 h-6" />
            </motion.div>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: isHovered ? "100%" : 0 }}
            transition={{ duration: 0.3 }}
            className={`h-0.5 mt-4 ${styles.text.replace('text-', 'bg-')} rounded-full`}
          />
        </div>
      </Link>
    </motion.div>
  );
}
