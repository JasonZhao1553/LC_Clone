import Editor from '@monaco-editor/react';

const LANG_MAP = {
  python: 'python',
  cpp: 'cpp',
  c: 'c',
};

export default function CodeEditor({ language, code, onChange }) {
  return (
    <Editor
      height="100%"
      language={LANG_MAP[language]}
      value={code}
      onChange={(value) => onChange(value ?? '')}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        padding: { top: 12 },
        lineNumbers: 'on',
        renderLineHighlight: 'line',
        tabSize: 4,
        automaticLayout: true,
      }}
    />
  );
}
