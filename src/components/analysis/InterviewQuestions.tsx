import { motion } from 'framer-motion';
import { MessageCircleQuestion } from 'lucide-react';
import type { InterviewQuestion } from '@/types';
import GlassCard from '@/components/ui/GlassCard';

const categoryStyles: Record<InterviewQuestion['category'], string> = {
  behavioral: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  technical: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  situational: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  'role-specific': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
};

export default function InterviewQuestions({ questions }: { questions: InterviewQuestion[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <MessageCircleQuestion size={18} className="text-cyan-300" />
        <h3 className="font-display font-semibold text-lg">Interview Prep</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {questions.map((q, i) => (
          <GlassCard key={q.id} delay={i * 0.05} className="p-5" hover>
            <span className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full border mb-3 ${categoryStyles[q.category]}`}>
              {q.category}
            </span>
            <p className="font-medium text-slate-100 leading-snug mb-2.5">{q.question}</p>
            <motion.p
              initial={{ opacity: 0.7 }}
              className="text-xs text-slate-500 leading-relaxed border-t border-glass-border pt-2.5 mt-2.5"
            >
              💡 {q.tip}
            </motion.p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
