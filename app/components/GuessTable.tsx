import { Idol } from "../types";

interface GuessTableProps {
  guesses: Idol[];
  targetIdol: Idol;
}

export default function GuessTable({ guesses, targetIdol }: GuessTableProps) {
  return (
    <div className="w-full select-none border border-slate-800 rounded-xl sm:rounded-2xl p-2 sm:p-3 bg-slate-900/30">
      <div className="max-h-[360px] sm:max-h-[420px] overflow-y-auto pr-1">
        <div className="flex flex-col divide-y divide-slate-700/80">
          {guesses.map((guess, idx) => (
            <div key={idx} className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2 w-full animate-fade-in py-2.5">
              <TableCell value={guess.name} isMatch={guess.name === targetIdol.name} />
              <TableCell value={guess.birthRange} isMatch={guess.birthRange === targetIdol.birthRange} />
              <TableCell value={guess.gen} isMatch={guess.gen === targetIdol.gen} />
              <TableCell value={guess.group} isMatch={guess.group === targetIdol.group} />
              <TableCell value={guess.agency} isMatch={guess.agency === targetIdol.agency} />
              <TableCell value={guess.status} isMatch={guess.status === targetIdol.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TableCell({ value, isMatch }: { value: string; isMatch: boolean }) {
  return (
    <div className={`py-2.5 sm:py-4 px-1.5 sm:px-2 rounded-lg sm:rounded-xl text-center text-[10px] sm:text-xs font-bold shadow-md transition-all duration-500 flex items-center justify-center break-words min-h-10 sm:min-h-13 ${
      isMatch 
        ? 'bg-emerald-600 text-white border border-emerald-500/30 shadow-emerald-950/20' 
        : 'bg-rose-950/60 text-rose-300 border border-rose-900/40 shadow-rose-950/20'
    }`}>
      {value}
    </div>
  );
}