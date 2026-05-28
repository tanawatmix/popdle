"use client";
import { useState, useMemo, useEffect } from "react";
import Header from "./components/Header";
import HintSection from "./components/HintSection";
import SearchBox from "./components/SearchBox";
import GuessTable from "./components/GuessTable";
import { Idol } from "./types";
import { IDOL_DB } from "./data/idols";

export default function Kpopdle() {
  const [search, setSearch] = useState("");
  const [guesses, setGuesses] = useState<Idol[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [targetIdol, setTargetIdol] = useState<Idol | null>(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * IDOL_DB.length);
    setTargetIdol(IDOL_DB[randomIndex]);
  }, []);

  const filteredIdols = useMemo(() => {
    if (!search.trim()) return [];
    return IDOL_DB.filter(
      (idol) =>
        idol.name.toLowerCase().includes(search.toLowerCase()) &&
        !guesses.find((g) => g.id === idol.id)
    );
  }, [search, guesses]);

  const handleGuess = (idol: Idol) => {
    if (!targetIdol) return;
    setGuesses([idol, ...guesses]);
    setSearch("");
    if (idol.id === targetIdol.id) setIsWon(true);
  };

  if (!targetIdol) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-50 font-sans p-10 px-5">
      <div className="max-w-3xl mx-auto">
        <Header />
        <HintSection targetIdol={targetIdol} guessesCount={guesses.length} isWon={isWon} />
        
        {!isWon ? (
          <SearchBox 
            search={search} 
            setSearch={setSearch} 
            filteredIdols={filteredIdols} 
            handleGuess={handleGuess} 
          />
        ) : (
          <div className="text-center p-5 bg-emerald-400/10 border-2 border-emerald-400 rounded-2xl mb-8 animate-bounce">
            <h2 className="text-emerald-400 text-2xl font-bold m-0">🎉 เก่งมาก! ตอบถูกใน {guesses.length} ครั้ง 🎉</h2>
          </div>
        )}

        {guesses.length > 0 && <GuessTable guesses={guesses} targetIdol={targetIdol} />}
      </div>
    </main>
  );
}