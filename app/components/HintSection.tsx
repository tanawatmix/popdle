import { useState, useEffect } from "react";
import { Idol } from "../types";

interface HintSectionProps {
  targetIdol: Idol;
  guessesCount: number;
  isWon: boolean;
}

export default function HintSection({ targetIdol, guessesCount, isWon }: HintSectionProps) {
  const [revealGen, setRevealGen] = useState(false);
  const [revealAgency, setRevealAgency] = useState(false);
  const [revealPhoto, setRevealPhoto] = useState(false);
  
  // State สำหรับกำหนดว่าจะสุ่มได้คำใบ้ "ตา" หรือ "ปาก" สำหรับรอบนั้นๆ
  const [photoType, setPhotoType] = useState<"eyes" | "lips">("eyes");

  useEffect(() => {
    // ทุกครั้งที่เปลี่ยนตัวละครเป้าหมาย ให้สุ่มว่าจะใบ้ ตา หรือ ปาก
    const types: ("eyes" | "lips")[] = ["eyes", "lips"];
    const randomType = types[Math.floor(Math.random() * types.length)];
    setPhotoType(randomType);
    
    // Reset สถานะการเปิดคำใบ้เมื่อเริ่มเกมใหม่
    setRevealGen(false);
    setRevealAgency(false);
    setRevealPhoto(false);
  }, [targetIdol]);

  // เปิดคำใบ้ทั้งหมดอัตโนมัติเมื่อชนะ
  useEffect(() => {
    if (isWon) {
      setRevealGen(true);
      setRevealAgency(true);
      setRevealPhoto(true);
    }
  }, [isWon]);

  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-slate-700 mb-8">
      <h2 className="text-sm text-slate-300 mb-4 text-center uppercase tracking-widest font-bold">
        💡 Game Hints
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-center">
        
        {/* Hint 1: Gen */}
        <TextHintBox
          title="คำใบ้ 1: เจนของวง"
          value={targetIdol.gen}
          isUnlocked={guessesCount >= 2 || isWon}
          isRevealed={revealGen}
          onReveal={() => setRevealGen(true)}
          requiredGuesses={2 - guessesCount}
        />

        {/* Hint 2: agency */}
        <TextHintBox
          title="คำใบ้ 2: ค่าย"
          value={targetIdol.agency}
          isUnlocked={guessesCount >= 4 || isWon}
          isRevealed={revealAgency}
          onReveal={() => setRevealAgency(true)}
          requiredGuesses={4 - guessesCount}
        />

        {/* Hint 3: Photo Partial (ตา หรือ ปาก) */}
        <div className="flex flex-col items-center bg-slate-800 p-4 rounded-xl border border-slate-600 min-h-30 justify-center">
          <span className="text-xs text-pink-400 font-bold mb-2">
            คำใบ้ 3: รูปบางส่วน ({isWon ? "เฉลยหน้าเต็ม" : photoType === "eyes" ? "ดวงตา" : "ริมฝีปาก"})
          </span>
          
          {!(guessesCount >= 6 || isWon) ? (
            <span className="text-xs text-slate-500 text-center">
              ผิดอีก <strong className="text-rose-500 text-sm">{6 - guessesCount}</strong> ครั้ง
            </span>
          ) : revealPhoto ? (
            <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-pink-400 bg-slate-900">
              <img 
                src={targetIdol.img} 
                alt="Partial Hint" 
                className="w-full h-full object-cover transition-all duration-500"
                style={{ 
                  transform: isWon ? "none" : "scale(3)", 
                  objectPosition: isWon 
                    ? "center" 
                    : photoType === "eyes" ? "center 25%" : "center 75%" 
                }} 
              />
            </div>
          ) : (
            <button 
              onClick={() => setRevealPhoto(true)} 
              className="bg-sky-400 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-sky-300 transition-colors"
            >
              👁️ เปิดรูปภาพใบ้
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

function TextHintBox({ title, value, isUnlocked, isRevealed, onReveal, requiredGuesses }: any) {
  return (
    <div className="flex flex-col items-center bg-slate-800 p-4 rounded-xl border border-slate-600 min-h-30 justify-center">
      <span className="text-xs text-pink-400 font-bold mb-2">{title}</span>
      {!isUnlocked ? (
        <span className="text-xs text-slate-500 text-center">
          ผิดอีก <strong className="text-rose-500 text-sm">{requiredGuesses}</strong> ครั้ง
        </span>
      ) : isRevealed ? (
        <span className="text-lg font-black text-emerald-400">{value}</span>
      ) : (
        <button 
          onClick={onReveal} 
          className="bg-sky-400 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-sky-300 transition-colors"
        >
          🔓 เปิดดู
        </button>
      )}
    </div>
  );
}