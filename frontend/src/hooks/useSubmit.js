import { useState } from 'react';
import { submitCode } from '../api/client';

export function useSubmit() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function submit(problemId, language, code) {
    setLoading(true);
    setResult(null);
    try {
      const data = await submitCode(problemId, language, code);
      setResult(data);
    } catch (err) {
      setResult({ status: 'error', error: err.message });
    } finally {
      setLoading(false);
    }
  }

  function clearResult() {
    setResult(null);
  }

  return { submit, loading, result, clearResult };
}
