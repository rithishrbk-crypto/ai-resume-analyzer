import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, CheckCircle2, Clipboard, ClipboardCheck } from 'lucide-react';
import { analyzeResume } from '@/lib/analyzer';
import { analyzeLine, splitIntoLines } from '@/lib/rewriteEngine';
import ScoreCircle from '@/components/analysis/ScoreCircle';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import BulletFixCard from '@/components/fixmode/BulletFixCard';

interface FixModeEditorProps {
  initialText: string;
  baselineScore: number;
}

export default function FixModeEditor({ initialText, baselineScore }: FixModeEditorProps) {
  const originalLines = useMemo(() => splitIntoLines(initialText), [initialText]);
  const [lines, setLines] = useState<string[]>(originalLines);
  const [copied, setCopied] = useState(false);

  const fullText = lines.join('\n');
  const liveAnalysis = useMemo(() => analyzeResume(fullText), [fullText]);
  const lineMeta = useMemo(() => lines.map((l) => analyzeLine(l)), [lines]);

  const flaggedIndices = lineMeta
    .map((m, i) => ({ m, i }))
    .filter(({ m }) => m.isBullet && m.status === 'needs-work')
    .map(({ i }) => i);

  const delta = liveAnalysis.atsScore - baselineScore;

  const applySuggestion = (index: number) => {
    const suggestion = lineMeta[index].suggestion;
    if (!suggestion) return;
    setLines((prev) => prev.map((l, i) => (i === index ? suggestion : l)));
  };

  const revertLine = (index: number) => {
    setLines((prev) => prev.map((l, i) => (i === index ? originalLines[index] : l)));
  };

  const editLine = (index: number, value: string) => {
    setLines((prev) => prev.map((l, i) => (i === index ? value : l)));
  };

  const resetAll = () => setLines(originalLines);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <div className="space-y-8">
      <GlassCard className="p-6 flex flex-col sm:flex-row items-center gap-6 justify-between">
        <div className="flex items-center gap-6">
          <ScoreCircle score={liveAnalysis.atsScore} size={110} label="Live score" />
          <div>
            <p className="card-label mb-1">Change since upload</p>
            <motion.p
              key={delta}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`font-mono text-2xl font-bold ${
                delta > 0 ? 'text-emerald-400' : delta < 0 ? 'text-rose-400' : 'text-slate-400'
              }`}
            >
              {delta > 0 ? '+' : ''}
              {delta}
            </motion.p>
            <p className="text-xs text-slate-500 mt-1">
              {flaggedIndices.length} line{flaggedIndices.length === 1 ? '' : 's'} still flagged
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            icon={copied ? <ClipboardCheck size={14} /> : <Clipboard size={14} />}
            onClick={copyText}
          >
            {copied ? 'Copied' : 'Copy updated text'}
          </Button>
          <Button variant="secondary" icon={<RefreshCcw size={14} />} onClick={resetAll}>
            Reset all
          </Button>
        </div>
      </GlassCard>

      {flaggedIndices.length === 0 ? (
        <div className="text-center py-16">
          <CheckCircle2 size={28} className="text-emerald-400 mx-auto mb-3" />
          <p className="text-slate-200 font-medium">Every flagged line has been addressed.</p>
          <p className="text-sm text-slate-500 mt-1">
            Download the updated PDF report to lock in these changes.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {flaggedIndices.map((i, order) => (
            <BulletFixCard
              key={i}
              original={originalLines[i]}
              current={lines[i]}
              meta={lineMeta[i]}
              onEdit={(v) => editLine(i, v)}
              onApplySuggestion={() => applySuggestion(i)}
              onRevert={() => revertLine(i)}
              delay={order * 0.04}
            />
          ))}
        </div>
      )}
    </div>
  );
}
