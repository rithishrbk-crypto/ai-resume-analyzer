import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Trash2, Target } from 'lucide-react';
import type { HistoryEntry } from '@/types';
import GlassCard from '@/components/ui/GlassCard';

interface HistoryListProps {
  entries: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
}

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-400';
  if (score >= 50) return 'text-amber-400';
  return 'text-rose-400';
}

export default function HistoryList({ entries, onSelect, onDelete }: HistoryListProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mx-auto mb-4">
          <FileText size={22} className="text-slate-500" />
        </div>
        <p className="text-slate-300 font-medium">No scans yet</p>
        <p className="text-sm text-slate-500 mt-1">Analyzed resumes will appear here for quick access.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <AnimatePresence>
        {entries.map((entry, i) => (
          <motion.div
            key={entry.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: i * 0.04 }}
          >
            <GlassCard hover className="p-5 cursor-pointer h-full flex flex-col" onClick={() => onSelect(entry)}>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 border border-white/10 flex items-center justify-center">
                    <FileText size={15} className="text-cyan-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100 truncate">{entry.fileName}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(entry.createdAt).toLocaleDateString(undefined, {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(entry.id);
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                  aria-label="Delete entry"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="flex items-center gap-6 mt-auto pt-2">
                <div>
                  <p className="card-label mb-1">ATS Score</p>
                  <p className={`font-mono text-xl font-bold ${scoreColor(entry.atsScore)}`}>
                    {entry.atsScore}
                  </p>
                </div>
                {entry.matchPercent !== null && (
                  <div className="flex items-center gap-1.5">
                    <Target size={12} className="text-slate-500" />
                    <p className={`font-mono text-sm font-semibold ${scoreColor(entry.matchPercent)}`}>
                      {entry.matchPercent}% match
                    </p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
