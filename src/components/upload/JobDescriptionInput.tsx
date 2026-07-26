interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label htmlFor="jd" className="text-sm font-medium text-slate-300">
          Job description <span className="text-slate-500 font-normal">(optional)</span>
        </label>
        <span className="text-xs text-slate-500 font-mono">{value.length} chars</span>
      </div>
      <textarea
        id="jd"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here to get a match score, missing keywords, and tailored interview questions…"
        rows={8}
        className="w-full rounded-2xl bg-white/[0.02] border border-glass-border px-4 py-3.5 text-sm text-slate-200
          placeholder:text-slate-600 focus:border-cyan-400/50 focus:bg-white/[0.03] outline-none transition-colors resize-none scrollbar-thin"
      />
      {value.trim().length > 0 && value.trim().length < 40 && (
        <p className="text-xs text-amber-400 mt-2">Add a bit more detail for an accurate match score.</p>
      )}
    </div>
  );
}
