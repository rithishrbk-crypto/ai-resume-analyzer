import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanLine, History } from 'lucide-react';

const navItems = [
  { path: '/upload', label: 'Analyze' },
  { path: '/history', label: 'History' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50">
      <div className="absolute inset-0 bg-base-950/70 backdrop-blur-xl border-b border-glass-border" />
      <nav className="relative max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-glow">
            <ScanLine size={16} className="text-base-950" strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">Scanline</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className="relative px-4 py-2 text-sm font-medium">
                <span className={active ? 'text-white' : 'text-slate-400 hover:text-slate-200 transition-colors'}>
                  {item.label}
                </span>
                {active && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-px bg-gradient-to-r from-indigo-400 to-cyan-400"
                  />
                )}
              </Link>
            );
          })}
          <Link to="/history" className="sm:hidden p-2 text-slate-400">
            <History size={18} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
