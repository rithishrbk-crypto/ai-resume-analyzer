import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { SectionScore } from '@/types';
import ProgressBar from '@/components/ui/ProgressBar';
import GlassCard from '@/components/ui/GlassCard';

export default function SectionScoreCard({ section, delay = 0 }: { section: SectionScore; delay?: number }) {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard delay={delay} className="p-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left"
        aria-expanded={open}
      >
        <ProgressBar score={section.score} label={section.label} delay={delay} />
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-slate-500">{section.summary}</p>
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-slate-500 shrink-0 ml-2">
            <ChevronDown size={16} />
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 pt-4 border-t border-glass-border space-y-2.5">
              {section.suggestions.map((s, i) => (
                <li key={i} className="text-sm text-slate-400 flex gap-2.5">
                  <span className="text-cyan-400 mt-1 w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
