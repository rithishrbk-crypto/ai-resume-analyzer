import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-mono text-cyan-300 mb-6"
        >
          <Sparkles size={14} />
          Instant ATS analysis, zero setup
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight"
        >
          Know exactly why
          <br />
          your resume gets{' '}
          <span className="text-gradient">skipped.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-6 text-lg text-slate-400 max-w-lg"
        >
          Upload a resume, paste a job description, and get a section-by-section
          ATS score, missing keywords, and interview prep — all analyzed instantly in your browser.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link to="/upload" className="btn-primary">
            Scan your resume
            <ArrowRight size={16} />
          </Link>
          <a href="#how-it-works" className="btn-secondary">
            See how it works
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex items-center gap-6 text-xs text-slate-500 font-mono"
        >
          <span>7 scoring dimensions</span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span>PDF &amp; DOCX</span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span>Runs entirely client-side</span>
        </motion.div>
      </div>

      <ScanVisual />
    </section>
  );
}

function ScanVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-sm"
    >
      <div className="absolute -inset-8 bg-grid-glow opacity-70 pointer-events-none" />
      <div className="relative glass-panel p-6 animate-float">
        <div className="flex items-center justify-between mb-5">
          <span className="card-label">resume.pdf</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
        </div>
        <div className="space-y-2.5 mb-6">
          {[100, 92, 78, 85, 60, 95, 70].map((w, i) => (
            <div key={i} className="h-2.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="relative h-24 rounded-xl border border-glass-border overflow-hidden bg-white/[0.02] mb-6">
          <motion.div
            className="absolute left-0 right-0 h-10 bg-scan-gradient"
            animate={{ top: ['-10%', '110%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-cyan-300/80">
            scanning sections…
          </div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="card-label mb-1">ATS Score</p>
            <p className="font-mono text-3xl font-bold text-gradient">87</p>
          </div>
          <div className="flex gap-1.5">
            {[80, 95, 65, 90].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 4 }}
                animate={{ height: h * 0.5 }}
                transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: 'easeOut' }}
                className="w-2.5 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-400"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
