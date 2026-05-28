import { Idol } from "../types";

interface GuessTableProps {
  guesses: Idol[];
  targetIdol: Idol;
}

export default function GuessTable({ guesses, targetIdol }: GuessTableProps) {
  return (
    <div className="overflow-x-auto pb-5">
      <table className="w-full min-w-187.5 border-separate border-spacing-1.5">
        <thead>
          <tr className="text-slate-400 text-xs text-center uppercase tracking-wider">
            <th className="w-1/6 pb-2">Name</th>
            <th className="w-1/6 pb-2">Birth Year</th>
            <th className="w-1/6 pb-2">Gen</th>
            <th className="w-1/6 pb-2">Group</th>
            <th className="w-1/6 pb-2">Agency</th>
            <th className="w-1/6 pb-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {guesses.map((guess, idx) => (
            <tr key={idx} className="text-center font-bold">
              <TableCell value={guess.name} isMatch={guess.name === targetIdol.name} />
              <TableCell value={guess.birthRange} isMatch={guess.birthRange === targetIdol.birthRange} />
              <TableCell value={guess.gen} isMatch={guess.gen === targetIdol.gen} />
              <TableCell value={guess.group} isMatch={guess.group === targetIdol.group} />
              <TableCell value={guess.agency} isMatch={guess.agency === targetIdol.agency} />
              <TableCell value={guess.status} isMatch={guess.status === targetIdol.status} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableCell({ value, isMatch }: { value: string, isMatch: boolean }) {
  return (
    <td className={`py-4 px-2 rounded-lg text-sm shadow-sm transition-colors duration-300 ${isMatch ? 'bg-emerald-600 text-white' : 'bg-rose-700 text-white'}`}>
      {value}
    </td>
  );
}