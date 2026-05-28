import { ReactNode, useState, useEffect } from "react";
import { Idol } from "../types";
import { BuildingIcon, FolderIcon, HintIcon, SunIcon } from "./Icons";

interface HintSectionProps {
  targetIdol: Idol;
  guessesCount: number;
  isWon: boolean;
  onHintUnlockedChange: (count: number) => void;
}

export default function HintSection({ targetIdol, guessesCount, isWon, onHintUnlockedChange }: HintSectionProps) {
  const [revealGen, setRevealGen] = useState(false);
  const [revealAgency, setRevealAgency] = useState(false);
  const [revealPhoto, setRevealPhoto] = useState(false);
  const [photoType, setPhotoType] = useState<"eyes" | "lips">("eyes");

  const isGenUnlocked = guessesCount >= 2 || isWon;
  const isAgencyUnlocked = guessesCount >= 4 || isWon;
  const isPhotoUnlocked = guessesCount >= 6 || isWon;

  useEffect(() => {
    // นับจำนวนคำใบ้ที่ถูกปลดล็อกจริงและพร้อมให้กดดู
    let availableCount = 0;
    if (isGenUnlocked) availableCount++;
    if (isAgencyUnlocked) availableCount++;
    if (isPhotoUnlocked) availableCount++;
    onHintUnlockedChange(availableCount);
  }, [guessesCount, isWon, isGenUnlocked, isAgencyUnlocked, isPhotoUnlocked]);

  useEffect(() => {
    const types: ("eyes" | "lips")[] = ["eyes", "lips"];
    setPhotoType(types[Math.floor(Math.random() * types.length)]);
    setRevealGen(false);
    setRevealAgency(false);
    setRevealPhoto(false);
  }, [targetIdol]);

  useEffect(() => {
    if (isWon) {
      setRevealGen(true);
      setRevealAgency(true);
      setRevealPhoto(true);
    }
  }, [isWon]);

  return (
    <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-3 sm:p-6 mb-4 sm:mb-6 select-none">
      <div className="text-xs text-slate-400 font-semibold mb-3 sm:mb-5 flex items-center justify-center gap-1.5">
        <HintIcon size={14} />
        คำใบ้ 3 ประการ
      </div>
      <div className="flex sm:grid sm:grid-cols-3 gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 snap-x snap-mandatory">
        
        {/* Hint 1: Gen */}
        <HintBox
          icon={<SunIcon size={14} />} title="เจนของวง" value={targetIdol.gen}
          isUnlocked={isGenUnlocked} isRevealed={revealGen}
          onReveal={() => setRevealGen(true)} requiredCount={2 - guessesCount}
        />

        {/* Hint 2: Agency */}
        <HintBox
          icon={<BuildingIcon size={14} />} title="สังกัดค่าย" value={targetIdol.agency}
          isUnlocked={isAgencyUnlocked} isRevealed={revealAgency}
          onReveal={() => setRevealAgency(true)} requiredCount={4 - guessesCount}
        />

        {/* Hint 3: Photo Partial */}
        <div className="min-w-[210px] sm:min-w-0 snap-start bg-slate-900/60 border border-slate-800/60 rounded-xl p-3 sm:p-5 flex flex-col items-center justify-center min-h-24 sm:min-h-30">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-2">
            <FolderIcon size={14} />
            {isWon ? "เฉลย" : photoType === "eyes" ? "ดวงตา" : "ริมฝีปาก"}
          </div>
          {!isPhotoUnlocked ? (
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-black text-pink-500/90 mb-1">{6 - guessesCount}</div>
              <div className="text-[10px] text-slate-500">ครั้งอีก เพื่อปลดล็อก</div>
            </div>
          ) : revealPhoto ? (
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-pink-500/30 bg-slate-950 shadow-inner">
              <img 
                src={targetIdol.img} alt="Partial Hint" 
                className="w-full h-full object-cover transition-all duration-500"
                style={{ 
                  transform: isWon ? "none" : "scale(3.5)", 
                  objectPosition: isWon ? "center" : photoType === "eyes" ? "center 25%" : "center 75%" 
                }} 
              />
            </div>
          ) : (
            <button onClick={() => setRevealPhoto(true)} className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs transition-all active:scale-95 shadow-md shadow-sky-500/10">
              เปิดคำใบ้รูป
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

function HintBox({
  icon,
  title,
  value,
  isUnlocked,
  isRevealed,
  onReveal,
  requiredCount,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  isUnlocked: boolean;
  isRevealed: boolean;
  onReveal: () => void;
  requiredCount: number;
}) {
  return (
    <div className="min-w-[210px] sm:min-w-0 snap-start bg-slate-900/60 border border-slate-800/60 rounded-xl p-3 sm:p-5 flex flex-col items-center justify-center min-h-24 sm:min-h-30 text-center">
      <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-2">
        <span>{icon}</span> {title}
      </div>
      {!isUnlocked ? (
        <div>
          <div className="text-xl sm:text-2xl font-black text-pink-500/90 mb-1">{requiredCount}</div>
          <div className="text-[10px] text-slate-500">ครั้งอีก เพื่อปลดล็อก</div>
        </div>
      ) : isRevealed ? (
        <div className="text-sm sm:text-base font-black text-emerald-400 px-2 py-1 tracking-wide animate-fade-in">
          {value}
        </div>
      ) : (
        <button onClick={onReveal} className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs transition-all active:scale-95 shadow-md shadow-sky-500/10">
          เปิดดูข้อมูล
        </button>
      )}
    </div>
  );
}