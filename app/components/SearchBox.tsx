import { Idol } from "../types";

interface SearchBoxProps {
  search: string;
  setSearch: (val: string) => void;
  filteredIdols: Idol[];
  handleGuess: (idol: Idol) => void;
}

export default function SearchBox({ search, setSearch, filteredIdols, handleGuess }: SearchBoxProps) {
  return (
    <div className="relative mb-8 z-10">
      <input
        type="text" 
        placeholder="🔍 พิมพ์ชื่อไอดอลเพื่อทาย..."
        value={search} 
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-6 py-4 text-base rounded-xl border-2 border-slate-600 bg-slate-950 text-white outline-none focus:border-pink-400 transition-colors"
      />
      {filteredIdols.length > 0 && (
        <ul className="absolute top-full left-0 right-0 bg-slate-800 border border-slate-700 rounded-xl mt-2 p-0 list-none max-h-52 overflow-y-auto shadow-2xl">
          {filteredIdols.map((idol) => (
            <li 
              key={idol.id} 
              onClick={() => handleGuess(idol)} 
              className="px-5 py-3 cursor-pointer border-b border-slate-700 hover:bg-slate-700 transition-colors"
            >
              <strong className="text-base">{idol.name}</strong> 
              <span className="text-slate-400 text-sm ml-2">({idol.group})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}