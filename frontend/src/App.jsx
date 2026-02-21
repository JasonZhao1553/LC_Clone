import { useState, useEffect, useRef } from 'react';
import Split from 'react-split';
import { fetchProblems, fetchProblem } from './api/client';
import { useSubmit } from './hooks/useSubmit';
import ProblemList from './components/ProblemList';
import ProblemDescription from './components/ProblemDescription';
import CodeEditor from './components/CodeEditor';
import LanguageSelector from './components/LanguageSelector';
import ResultsPanel from './components/ResultsPanel';

export default function App() {
  const [problems, setProblems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('python');
  // Store user edits per problem+language so switching doesn't lose work
  const codeCache = useRef({});
  const [code, setCode] = useState('');
  const { submit, loading, result, clearResult } = useSubmit();

  // Load problem list on mount
  useEffect(() => {
    fetchProblems()
      .then((data) => {
        setProblems(data);
        if (data.length > 0) setSelectedId(data[0].id);
      })
      .catch(console.error);
  }, []);

  // Load problem detail when selection changes
  useEffect(() => {
    if (!selectedId) return;
    fetchProblem(selectedId)
      .then((data) => {
        setProblem(data);
        clearResult();
        // Load cached code or starter code
        const cached = codeCache.current[`${selectedId}:${language}`];
        setCode(cached ?? data.starterCode?.[language] ?? '');
      })
      .catch(console.error);
  }, [selectedId]);

  // Handle language change: cache current code, load new
  function handleLanguageChange(newLang) {
    if (selectedId) {
      codeCache.current[`${selectedId}:${language}`] = code;
    }
    setLanguage(newLang);
    const cached = codeCache.current[`${selectedId}:${newLang}`];
    setCode(cached ?? problem?.starterCode?.[newLang] ?? '');
  }

  // Handle problem selection: cache current code
  function handleSelectProblem(id) {
    if (selectedId) {
      codeCache.current[`${selectedId}:${language}`] = code;
    }
    setSelectedId(id);
  }

  function handleCodeChange(value) {
    setCode(value);
    if (selectedId) {
      codeCache.current[`${selectedId}:${language}`] = value;
    }
  }

  function handleSubmit() {
    if (!selectedId || !code.trim()) return;
    submit(selectedId, language, code);
  }

  return (
    <Split
      className="flex h-full"
      sizes={[15, 35, 50]}
      minSize={[120, 200, 300]}
      gutterSize={4}
      direction="horizontal"
    >
      {/* Left sidebar: Problem list */}
      <ProblemList
        problems={problems}
        selectedId={selectedId}
        onSelect={handleSelectProblem}
      />

      {/* Center: Problem description */}
      <ProblemDescription problem={problem} />

      {/* Right: Editor + Results stacked vertically */}
      <Split
        className="flex flex-col"
        sizes={[65, 35]}
        minSize={[150, 100]}
        gutterSize={4}
        direction="vertical"
      >
        {/* Editor pane */}
        <div className="flex flex-col bg-[#1e1e1e]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#252540] border-b border-[#2a2a4e]">
            <LanguageSelector
              language={language}
              onChange={handleLanguageChange}
            />
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-1.5 rounded transition-colors cursor-pointer"
            >
              {loading ? 'Running...' : 'Submit'}
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <CodeEditor
              language={language}
              code={code}
              onChange={handleCodeChange}
            />
          </div>
        </div>

        {/* Results pane */}
        <ResultsPanel result={result} loading={loading} />
      </Split>
    </Split>
  );
}
