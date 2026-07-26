import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash } from 'lucide-react';
import HistoryList from '@/components/history/HistoryList';
import Button from '@/components/ui/Button';
import { loadHistory, deleteHistoryEntry, clearHistory } from '@/lib/storage';
import type { HistoryEntry } from '@/types';

export default function HistoryPage() {
  const [entries, setEntries] = useState<HistoryEntry[]>(() => loadHistory());
  const navigate = useNavigate();

  const handleDelete = (id: string) => setEntries(deleteHistoryEntry(id));
  const handleClearAll = () => {
    clearHistory();
    setEntries([]);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-10 flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Scan history</h1>
          <p className="text-slate-400 mt-2 text-sm">
            Stored locally in this browser — nothing is sent to a server.
          </p>
        </div>
        {entries.length > 0 && (
          <Button variant="secondary" icon={<Trash size={14} />} onClick={handleClearAll}>
            Clear all
          </Button>
        )}
      </motion.div>

      <HistoryList
        entries={entries}
        onSelect={(entry) => navigate('/results', { state: { entry } })}
        onDelete={handleDelete}
      />
    </div>
  );
}
