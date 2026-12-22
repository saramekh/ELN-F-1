interface FormulaBlockProps {
  expression: string;
  label?: string;
  note?: string;
}

export function FormulaBlock({ expression, label, note }: FormulaBlockProps) {
  return (
    <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 flex flex-col gap-1">
      {label && (
        <span className="text-xs font-medium text-slate-500">{label}</span>
      )}
      <div className="font-mono text-[13.5px] sm:text-sm font-medium text-slate-900 overflow-x-auto whitespace-nowrap">
        {expression}
      </div>
      {note && (
        <span className="text-xs text-slate-500 leading-relaxed">{note}</span>
      )}
    </div>
  );
}
