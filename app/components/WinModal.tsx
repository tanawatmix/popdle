import { Idol } from "../types";
import { AlertIcon, TrophyIcon } from "./Icons";

interface WinModalProps {
  isOpen: boolean;
  isWon: boolean;
  guessesCount: number;
  targetIdol: Idol;
  onResetGame: () => void;
}

export default function WinModal({
  isOpen,
  isWon,
  guessesCount,
  targetIdol,
  onResetGame,
}: WinModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-[#161d31] border border-slate-800 max-w-sm w-full rounded-[28px] p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative flex flex-col items-center">
        
        {/* Confetti Emoji */}
        <div className="mb-4 animate-bounce text-pink-400">
          {isWon ? <TrophyIcon size={42} /> : <AlertIcon size={42} />}
        </div>
        
        <h2 className={`text-2xl font-black mb-1 ${isWon ? "text-emerald-400" : "text-rose-400"}`}>
          {isWon ? "ถูกต้อง!" : "คุณเดาไม่ถูก"}
        </h2>
        <p className="text-slate-400 text-xs font-semibold mb-6">
          {isWon ? `เดาถูกใน ${guessesCount} ครั้ง` : "ครบ 10 ครั้งแล้ว เกมจบและเฉลยคำตอบ"}
        </p>
        
        {/* Idol Display Card */}
        <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 mb-8 flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-pink-500/40 mb-3 shadow-lg">
            <img 
              src={targetIdol.img} 
              alt={targetIdol.name} 
              className="w-full h-full object-cover"
              onError={(e) => {
                // เผื่อถ้ารูปยังไม่มีในโฟลเดอร์ ให้ดึงรูป placeholder สีพื้นแทนไม่ให้พังครับ
                e.currentTarget.src = "https://placehold.co/150x150/1e293b/f472b6?text=" + targetIdol.name;
              }}
            />
          </div>
          <div className="text-lg font-black text-pink-400">{targetIdol.name}</div>
          <div className="text-xs font-medium text-slate-500 mt-1">
            {targetIdol.group} · {targetIdol.agency}
          </div>
        </div>

        {/* Play Again Button */}
        <button 
          onClick={onResetGame}
          className="w-full bg-pink-500 hover:bg-pink-400 text-white font-black py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-pink-500/25 text-sm tracking-wide"
        >
          เล่นใหม่
        </button>
      </div>
    </div>
  );
}