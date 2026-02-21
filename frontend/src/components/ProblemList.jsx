const DIFFICULTY_COLORS = {
  easy: 'text-green-400',
  medium: 'text-yellow-400',
  hard: 'text-red-400',
};

export default function ProblemList({ problems, selectedId, onSelect }) {
  return (
    <div className="h-full flex flex-col bg-[#1e1e3a]">
      <div className="px-4 py-3 border-b border-[#2a2a4e]">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
          Problems
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {problems.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`w-full text-left px-4 py-3 border-b border-[#2a2a4e] transition-colors cursor-pointer ${
              selectedId === p.id
                ? 'bg-[#2a2a5e] border-l-2 border-l-blue-500'
                : 'hover:bg-[#252550]'
            }`}
          >
            <div className="text-sm font-medium text-gray-200">{p.title}</div>
            <span
              className={`text-xs font-medium capitalize ${DIFFICULTY_COLORS[p.difficulty]}`}
            >
              {p.difficulty}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
