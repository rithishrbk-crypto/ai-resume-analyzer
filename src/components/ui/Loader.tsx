import { motion } from 'framer-motion';

interface LoaderProps {
  title: string;
  subtitle?: string;
}

export default function Loader({ title, subtitle }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative w-40 h-52 rounded-xl glass overflow-hidden">
        <div className="absolute inset-0 p-4 space-y-2 opacity-40">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-2 rounded-full bg-white/20" style={{ width: `${80 - (i % 3) * 15}%` }} />
          ))}
        </div>
        <motion.div
          className="absolute left-0 right-0 h-16 bg-scan-gradient"
          animate={{ top: ['-20%', '100%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="text-center">
        <p className="font-display font-medium text-lg text-slate-100">{title}</p>
        {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
