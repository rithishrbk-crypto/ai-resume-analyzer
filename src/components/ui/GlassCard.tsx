import type { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  delay?: number;
}

export default function GlassCard({ children, className = '', hover = false, delay = 0, ...rest }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-panel ${hover ? 'transition-all duration-300 hover:border-white/20 hover:-translate-y-1' : ''} ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.div>
  );
}
