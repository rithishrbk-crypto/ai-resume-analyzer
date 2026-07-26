import { motion } from 'framer-motion';
import { Sparkles, Undo2, AlertCircle } from 'lucide-react';
import type { LineAnalysis } from '@/lib/rewriteEngine';
import GlassCard from '@/components/ui/GlassCard';

interface BulletFixCardProps {
  original: string;
  current: string;
  meta: LineAnalysis;
  onEdit: (value: string) => void;
  onApplySuggestion: () => void;
  onRevert: () => void;
  delay?: number;
}

export default function BulletFixCard({
  original,
  current,
  meta,
  onEdit,
  onApplySuggestion,
  onRevert,
  delay = 0,
}: BulletFixCardProps) {
  const isModified = current !== original;

  return (
    <GlassCard delay={delay} className="p-5">
      <div className="flex flex-wrap gap-2 mb-3">
        {meta.issues.map((issue, i) => (
          <span
            key={i}
            className="text-[11px] font-mono px-2 py-1 rounded-full border bg-amber-500/10 text-amber-300 border-amber-500/20 flex items-center gap-1"
          >
            <AlertCircle size={11} /> {issue}
          </span>
        ))}
        {isModified && (
          <span className="text-[11px] font-mono px-2 py-1 rounded-full border bg-emerald-500/10 text-emerald-300 border-emerald-500/20">
            edited
          </span>
        )}
      </div>

      <textarea
        value={current}
        onChange={(e) => onEdit(e.target.value)}
        rows={2}
        className="w-full rounded-xl bg-white/[0.02] border border-glass-border px-3.5 py-2.5 text-sm text-slate-200
          focus:border-cyan-400/50 outline-none transition-colors resize-none leading-relaxed"
      />

      {meta.suggestion && meta.suggestion !== current && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-xl bg-cyan-500/5 border border-cyan-500/15 px-3.5 py-2.5"
        >
          <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-1.5 flex items-center gap-1.5">
            <Sparkles size={11} /> Suggested rewrite
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">{meta.suggestion}</p>
          <button
            onClick={onApplySuggestion}
            className="mt-2.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            Apply this rewrite →
          </button>
        </motion.div>
      )}

      {isModified && (
        <button
          onClick={onRevert}
          className="mt-3 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1.5 transition-colors"
        >
          <Undo2 size={12} /> Revert to original
        </button>
      )}
    </GlassCard>
  );
}
