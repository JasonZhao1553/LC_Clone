const LANGUAGES = [
  { value: 'python', label: 'Python' },
  { value: 'cpp', label: 'C++' },
  { value: 'c', label: 'C' },
];

export default function LanguageSelector({ language, onChange }) {
  return (
    <select
      value={language}
      onChange={(e) => onChange(e.target.value)}
      className="bg-[#2a2a4e] text-gray-200 text-sm px-3 py-1.5 rounded border border-[#3a3a5e] focus:outline-none focus:border-blue-500 cursor-pointer"
    >
      {LANGUAGES.map((l) => (
        <option key={l.value} value={l.value}>
          {l.label}
        </option>
      ))}
    </select>
  );
}
