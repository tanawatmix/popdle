import { Idol } from "../types";
import { SearchIcon } from "./Icons";

interface SearchBoxProps {
  search: string;
  setSearch: (val: string) => void;
  filteredIdols: Idol[];
  handleGuess: (idol: Idol) => void;
}

export default function SearchBox({ search, setSearch, filteredIdols, handleGuess }: SearchBoxProps) {
  return (
    <div className="relative mb-4 sm:mb-6 z-20">
      <div className="relative group">
        <span className="absolute inset-y-0 left-4 sm:left-5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-pink-400 transition-colors">
          <SearchIcon size={18} />
        </span>
        <input
          type="text" 
          placeholder="พิมพ์ชื่อไอดอล หรือชื่อวง..."
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 sm:pl-14 pr-4 sm:pr-6 py-3 sm:py-4 text-sm rounded-xl sm:rounded-2xl border border-slate-800 bg-slate-950/80 text-white outline-none focus:border-pink-500/80 focus:ring-1 focus:ring-pink-500/30 transition-all placeholder-slate-600 font-medium shadow-inner"
        />
      </div>
      
      {filteredIdols.length > 0 && (
        <ul className="absolute top-full left-0 right-0 bg-[#161d31] border border-slate-800 rounded-xl sm:rounded-2xl mt-2 p-1.5 list-none max-h-52 sm:max-h-64 overflow-y-auto shadow-[0_15px_30px_rgba(0,0,0,0.6)] z-30 divide-y divide-slate-800/50">
          {filteredIdols.map((idol) => {
            const firstLetter = idol.name.charAt(0).toUpperCase();
            return (
              <li 
                key={idol.id} 
                onClick={() => handleGuess(idol)} 
                className="px-3 sm:px-4 py-2.5 sm:py-3.5 cursor-pointer flex items-center gap-3 sm:gap-4 hover:bg-slate-800/70 rounded-lg sm:rounded-xl transition-all group"
              >
                {/* อวาตาร์จำลองตัวอักษรแรกแบบในภาพตัวอย่าง */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 font-black flex items-center justify-center text-xs sm:text-sm group-hover:bg-pink-500 group-hover:text-slate-950 transition-all">
                  {firstLetter}
                </div>
                <div className="flex flex-col">
                  <strong className="text-xs sm:text-sm font-bold text-slate-200 group-hover:text-white transition-colors">{idol.name}</strong> 
                  <span className="text-slate-500 text-xs font-semibold mt-0.5">{idol.group} · {idol.gen}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}