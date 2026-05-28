import { EyeIcon, LipsIcon } from "./Icons";

interface HintBoxProps {
  img: string;
  isUnlocked: boolean;
  isRevealed: boolean;
  onReveal: () => void;
  isWon: boolean;
  requiredGuesses: number;
  label: string;
  objectPosition: string;
}

export default function HintBox({ img, isUnlocked, isRevealed, onReveal, isWon, requiredGuesses, label, objectPosition }: HintBoxProps) {
  return (
    <div className="w-36 h-36 rounded-xl bg-slate-800 border-2 border-slate-600 overflow-hidden relative flex items-center justify-center">
      {!isUnlocked ? (
        <span className="text-xs text-slate-500 text-center">
          ผิดอีก <strong className="text-rose-500 text-base">{requiredGuesses}</strong> ครั้ง<br/>เพื่อปลดล็อก{label}
        </span>
      ) : isRevealed ? (
        <img 
          src={img} 
          alt={`${label} Hint`} 
          className="w-full h-full object-cover transition-all duration-500 ease-in-out"
          style={{ 
            transform: isWon ? "none" : "scale(3)", 
            objectPosition: isWon ? "center" : objectPosition 
          }} 
        />
      ) : (
        <button 
          onClick={onReveal} 
          className="bg-sky-400 text-slate-900 px-4 py-2 rounded-lg font-bold w-4/5 text-center leading-snug hover:bg-sky-300 transition-colors"
        >
          <span className="inline-flex justify-center mb-1">
            {label === "ตา" ? <EyeIcon size={16} /> : <LipsIcon size={16} />}
          </span>
          <br />
          กดดูคำใบ้
        </button>
      )}
    </div>
  );
}