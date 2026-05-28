"use client";

import { useEffect, useMemo, useState } from "react";
import GuessTable from "./components/GuessTable";
import Header from "./components/Header";
import HintSection from "./components/HintSection";
import SearchBox from "./components/SearchBox";
import StatsBar from "./components/StatsBar";
import WinModal from "./components/WinModal";
import { IDOL_DB } from "./data/idols";
import { Idol } from "./types";

export default function Kpopdle() {
  const [search, setSearch] = useState("");
  const [guesses, setGuesses] = useState<Idol[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [isLost, setIsLost] = useState(false);
  const [hintsAvailable, setHintsAvailable] = useState(0);
  const [targetIdol, setTargetIdol] = useState<Idol | null>(null);

  const getRandomIdol = (excludeId?: string) => {
    const pool = excludeId
      ? IDOL_DB.filter((idol) => idol.id !== excludeId)
      : IDOL_DB;
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  };

  useEffect(() => {
    setTargetIdol(getRandomIdol());
  }, []);

  const filteredIdols = useMemo(() => {
    if (!search.trim()) return [];
    return IDOL_DB.filter(
      (idol) =>
        (idol.name.toLowerCase().includes(search.toLowerCase()) ||
          idol.group.toLowerCase().includes(search.toLowerCase())) &&
        !guesses.find((g) => g.id === idol.id)
    );
  }, [search, guesses]);

  const handleGuess = (idol: Idol) => {
    if (!targetIdol || isWon || isLost) return;
    const nextGuesses = [idol, ...guesses];
    setGuesses(nextGuesses);
    setSearch("");
    if (idol.id === targetIdol.id) {
      setIsWon(true);
      return;
    }

    if (nextGuesses.length >= 10) {
      setIsLost(true);
    }
  };

  const handleResetGame = () => {
    setTargetIdol((prev) => getRandomIdol(prev?.id));
    setGuesses([]);
    setSearch("");
    setIsWon(false);
    setIsLost(false);
    setHintsAvailable(0);
  };

  if (!targetIdol) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-3 sm:py-6 px-3 sm:px-5">
      <div className="max-w-4xl mx-auto">
        <Header />
        <StatsBar guessesCount={guesses.length} hintsAvailable={hintsAvailable} />
        <HintSection
          targetIdol={targetIdol}
          guessesCount={guesses.length}
          isWon={isWon || isLost}
          onHintUnlockedChange={setHintsAvailable}
        />

        {!isWon && !isLost && (
          <SearchBox
            search={search}
            setSearch={setSearch}
            filteredIdols={filteredIdols}
            handleGuess={handleGuess}
          />
        )}

        {guesses.length > 0 && <GuessTable guesses={guesses} targetIdol={targetIdol} />}
      </div>

      <WinModal
        isOpen={isWon || isLost}
        isWon={isWon}
        guessesCount={guesses.length}
        targetIdol={targetIdol}
        onResetGame={handleResetGame}
      />
    </main>
  );
}