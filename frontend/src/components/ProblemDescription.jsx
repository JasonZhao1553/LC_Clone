const DIFFICULTY_BADGE = {
  easy: 'bg-green-900/50 text-green-400',
  medium: 'bg-yellow-900/50 text-yellow-400',
  hard: 'bg-red-900/50 text-red-400',
};

export default function ProblemDescription({ problem }) {
  if (!problem) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Select a problem to get started
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-6 bg-[#1e1e3a]">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-xl font-bold text-white">{problem.title}</h1>
        <span
          className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${DIFFICULTY_BADGE[problem.difficulty]}`}
        >
          {problem.difficulty}
        </span>
      </div>

      <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap mb-6">
        {problem.description}
      </div>

      {problem.examples?.map((ex, i) => (
        <div key={i} className="mb-4 rounded bg-[#16162e] p-4">
          <div className="text-xs font-semibold text-gray-400 mb-2">
            Example {i + 1}
          </div>
          <div className="text-sm font-mono text-gray-300 space-y-1">
            <div>
              <span className="text-gray-500">Input: </span>
              {ex.input}
            </div>
            <div>
              <span className="text-gray-500">Output: </span>
              {ex.output}
            </div>
            {ex.explanation && (
              <div className="text-gray-400 mt-1">
                <span className="text-gray-500">Explanation: </span>
                {ex.explanation}
              </div>
            )}
          </div>
        </div>
      ))}

      {problem.constraints?.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">
            Constraints
          </h3>
          <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
            {problem.constraints.map((c, i) => (
              <li key={i} className="font-mono text-xs">
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
