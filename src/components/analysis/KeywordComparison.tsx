import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import type { JobMatchResult } from '@/types';
import GlassCard from '@/components/ui/GlassCard';
import ScoreCircle from '@/components/analysis/ScoreCircle';

export default function KeywordComparison({ jobMatch }: { jobMatch: JobMatchResult }) {
  return (
    <GlassCard className="p-7">
      <div className="flex items-center gap-2 mb-6">
        <Target size={18} className="text-cyan-300" />
        <h3 className="font-display font-semibold text-lg">Job Description Match</h3>
      </div>

      <div className="grid md:grid-cols-[auto_1fr] gap-8 items-center">
        <div className="flex justify-center">
          <ScoreCircle score={jobMatch.matchPercent} size={150} label="Match" />
        </div>

        <div className="space-y-6">
          <TagGroup title="Matched keywords" tags={jobMatch.matchedKeywords} tone="emerald" empty="No overlapping keywords found." />
          <TagGroup title="Missing skills" tags={jobMatch.missingSkills} tone="rose" empty="No missing skills detected — nice work." />
          <TagGroup title="Missing keywords" tags={jobMatch.missingKeywords} tone="amber" empty="No missing keywords detected." />
        </div>
      </div>
    </GlassCard>
  );
}

function TagGroup({
  title,
  tags,
  tone,
  empty,
}: {
  title: string;
  tags: string[];
  tone: 'emerald' | 'rose' | 'amber';
  empty: string;
}) {
  const toneClasses: Record<string, string> = {
    emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    rose: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  };

  return (
    <div>
      <p className="card-label mb-2.5">{title}</p>
      {tags.length === 0 ? (
        <p className="text-sm text-slate-500">{empty}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 14).map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02 }}
              className={`text-xs font-mono px-2.5 py-1 rounded-full border ${toneClasses[tone]}`}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
