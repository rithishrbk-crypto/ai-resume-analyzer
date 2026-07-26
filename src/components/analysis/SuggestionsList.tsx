import { CheckCircle2, AlertTriangle } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

interface SuggestionsListProps {
  strengths: string[];
  weaknesses: string[];
}

export default function SuggestionsList({ strengths, weaknesses }: SuggestionsListProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <GlassCard className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 size={18} className="text-emerald-400" />
          <h3 className="font-display font-semibold">Strengths</h3>
        </div>
        <ul className="space-y-3">
          {strengths.map((s, i) => (
            <li key={i} className="text-sm text-slate-400 leading-relaxed flex gap-2.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </GlassCard>

      <GlassCard className="p-6" delay={0.08}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={18} className="text-amber-400" />
          <h3 className="font-display font-semibold">Areas to improve</h3>
        </div>
        <ul className="space-y-3">
          {weaknesses.map((s, i) => (
            <li key={i} className="text-sm text-slate-400 leading-relaxed flex gap-2.5">
              <span className="w-1 h-1 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
