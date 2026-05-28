import { MicIcon, SparkleIcon } from "./Icons";

export default function Header() {
  return (
    <header className="text-center mb-4 sm:mb-6 flex flex-col items-center select-none">
      <span className="bg-pink-500/10 text-pink-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-pink-500/20 mb-2 tracking-wider uppercase inline-flex items-center gap-1.5">
        <SparkleIcon size={12} />
        K-POP IDOL GAME
      </span>
      <h1 className="text-3xl sm:text-5xl font-black text-pink-500 mb-1 tracking-tight bg-clip-text drop-shadow-[0_0_15px_rgba(244,114,182,0.3)]">
        K-POPDLE
      </h1>
      <p className="text-slate-400 text-xs sm:text-sm font-medium flex items-center gap-1.5">
        ทายชื่อไอดอล K-Pop จากคุณสมบัติ
        <MicIcon size={14} />
      </p>
    </header>
  );
}