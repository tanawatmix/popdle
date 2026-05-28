interface StatsBarProps {
  guessesCount: number;
  maxGuesses?: number;
  hintsAvailable: number;
}

export default function StatsBar({ guessesCount, maxGuesses = 10, hintsAvailable }: StatsBarProps) {
  const remaining = Math.max(0, maxGuesses - guessesCount);
  const progressPercentage = Math.min(100, (guessesCount / maxGuesses) * 100);

  return (
    <div className="w-full mb-4 sm:mb-6 select-none">
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3">
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-4 text-center">
          <div className="text-lg sm:text-2xl font-black text-pink-400">{guessesCount}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 sm:mt-1">เดาไปแล้ว</div>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-4 text-center">
          <div className="text-lg sm:text-2xl font-black text-emerald-400">{remaining}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 sm:mt-1">เหลืออีก</div>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-4 text-center">
          <div className="text-lg sm:text-2xl font-black text-amber-400">{hintsAvailable}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 sm:mt-1">คำใบ้พร้อม</div>
        </div>
      </div>

      {/* Progress Bar Line */}
      <div className="w-full h-1 bg-slate-900 rounded-full relative overflow-hidden">
        <div 
          className="h-full bg-pink-500/80 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progressPercentage}%` }}
        />
        <div className="absolute top-0 left-0 text-[9px] text-slate-600 mt-1.5">0</div>
        <div className="absolute top-0 right-0 text-[9px] text-pink-500 font-bold mt-1.5">{maxGuesses}</div>
      </div>
    </div>
  );
}