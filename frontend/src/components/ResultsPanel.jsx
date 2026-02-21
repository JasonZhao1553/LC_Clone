export default function ResultsPanel({ result, loading }) {
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-[#1a1a2e]">
        <div className="flex items-center gap-3 text-gray-400">
          <svg
            className="animate-spin h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Running tests...
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex items-center justify-center bg-[#1a1a2e] text-gray-600 text-sm">
        Submit your code to see results
      </div>
    );
  }

  if (result.status === 'error') {
    return (
      <div className="h-full overflow-y-auto bg-[#1a1a2e] p-4">
        <div className="bg-red-900/30 border border-red-800 rounded p-3">
          <div className="text-red-400 font-semibold text-sm mb-1">Error</div>
          <pre className="text-red-300 text-xs whitespace-pre-wrap font-mono">
            {result.error}
          </pre>
        </div>
      </div>
    );
  }

  const allPassed = result.results?.every((r) => r.passed);

  return (
    <div className="h-full overflow-y-auto bg-[#1a1a2e] p-4">
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-sm font-bold ${allPassed ? 'text-green-400' : 'text-red-400'}`}
        >
          {allPassed ? 'Accepted' : 'Wrong Answer'}
        </span>
        <span className="text-xs text-gray-500">
          {result.results?.filter((r) => r.passed).length}/{result.results?.length} passed
        </span>
      </div>

      <div className="space-y-2">
        {result.results?.map((r, i) => (
          <div
            key={i}
            className={`rounded p-3 border text-sm ${
              r.passed
                ? 'bg-green-900/20 border-green-800/50'
                : 'bg-red-900/20 border-red-800/50'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-gray-300">
                Test Case {r.testCase}
              </span>
              <div className="flex items-center gap-2">
                {r.runtimeMs != null && (
                  <span className="text-xs text-gray-500">
                    {r.runtimeMs.toFixed(1)} ms
                  </span>
                )}
                <span
                  className={`text-xs font-semibold ${r.passed ? 'text-green-400' : 'text-red-400'}`}
                >
                  {r.passed ? 'PASS' : 'FAIL'}
                </span>
              </div>
            </div>
            {!r.passed && (
              <div className="mt-2 text-xs font-mono space-y-1">
                <div className="text-gray-400">
                  Expected:{' '}
                  <span className="text-green-300">
                    {JSON.stringify(r.expected)}
                  </span>
                </div>
                <div className="text-gray-400">
                  Got:{' '}
                  <span className="text-red-300">
                    {JSON.stringify(r.actual)}
                  </span>
                </div>
                {r.error && (
                  <pre className="text-red-300 whitespace-pre-wrap mt-1">
                    {r.error}
                  </pre>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
