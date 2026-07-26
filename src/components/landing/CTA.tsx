import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl glass-panel px-8 py-16 text-center"
      >
        <div className="absolute inset-0 bg-grid-glow opacity-60 pointer-events-none" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-xl mx-auto">
            Stop guessing why your applications go quiet.
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto">
            Your first scan takes under a minute — and it's completely free.
          </p>
          <Link to="/upload" className="btn-primary mt-8">
            Scan your resume now
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
