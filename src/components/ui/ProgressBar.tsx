import { motion } from 'framer-motion';

interface ProgressBarProps {
  score: number;
  label: string;
  delay?: number;
}

function getBarColor(score: number): string {
  if (score >= 75) return 'from-emerald-500 to-emerald-400';
  if (score >= 50) return 'from-amber-500 to-amber-400';
  return 'from-rose-500 to-rose-400';
}

export default function ProgressBar({ score, label, delay = 0 }: ProgressBarProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-slate-300">{label}</span>
        <span className="font-mono text-sm text-slate-400">{score}</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${score}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full bg-gradient-to-r ${getBarColor(score)}`}
        />
      </div>
    </div>
  );
}
