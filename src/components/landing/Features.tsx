import { motion } from 'framer-motion';
import {
  FileSearch, Target, MessagesSquare, Download, Layers, Sparkle,
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const features = [
  {
    icon: FileSearch,
    title: 'Section-by-section scoring',
    desc: 'Formatting, grammar, skills, experience, education, projects, and keywords — each scored and explained.',
  },
  {
    icon: Target,
    title: 'Job description matching',
    desc: 'Paste any JD to see your match percentage, missing skills, and missing keywords instantly.',
  },
  {
    icon: MessagesSquare,
    title: 'Interview question prep',
    desc: 'Get personalized behavioral, technical, and role-specific questions based on your actual background.',
  },
  {
    icon: Download,
    title: 'Downloadable report',
    desc: 'Export a clean, shareable PDF summary of your full analysis in one click.',
  },
  {
    icon: Layers,
    title: 'Local history',
    desc: 'Every scan is saved to your browser so you can track improvement over time — no account needed.',
  },
  {
    icon: Sparkle,
    title: 'Actionable suggestions',
    desc: 'Every score comes with specific, practical fixes — not vague advice.',
  },
];

const steps = [
  { n: '01', title: 'Upload', desc: 'Drop in a PDF or DOCX resume.' },
  { n: '02', title: 'Scan', desc: 'We extract, parse, and score every section.' },
  { n: '03', title: 'Compare', desc: 'Paste a job description to check your match.' },
  { n: '04', title: 'Improve', desc: 'Follow tailored suggestions and prep for interviews.' },
];

export default function Features() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading eyebrow="Capabilities" title="Everything a hiring pipeline checks for" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {features.map((f, i) => (
            <GlassCard key={f.title} delay={i * 0.06} className="p-6" hover>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 border border-white/10 flex items-center justify-center mb-4">
                <f.icon size={18} className="text-cyan-300" />
              </div>
              <h3 className="font-display font-semibold text-base mb-1.5">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading eyebrow="Process" title="From upload to interview-ready in four steps" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              <span className="font-mono text-4xl font-bold text-white/10">{s.n}</span>
              <h3 className="font-display font-semibold text-lg mt-1">{s.title}</h3>
              <p className="text-sm text-slate-400 mt-1.5">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-[calc(100%-8px)] w-full h-px bg-gradient-to-r from-white/10 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className="card-label text-cyan-400 mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl">{title}</h2>
    </motion.div>
  );
}
