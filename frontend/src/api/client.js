const BASE = '/api';

export async function fetchProblems() {
  const res = await fetch(`${BASE}/problems`);
  if (!res.ok) throw new Error('Failed to fetch problems');
  return res.json();
}

export async function fetchProblem(id) {
  const res = await fetch(`${BASE}/problems/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch problem: ${id}`);
  return res.json();
}

export async function submitCode(problemId, language, code) {
  const res = await fetch(`${BASE}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ problemId, language, code }),
  });
  if (!res.ok) throw new Error('Submission failed');
  return res.json();
}
