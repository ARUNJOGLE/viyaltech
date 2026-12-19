import { useEffect } from 'react';

const BASE = 'Viyal Technologies';

export function useDocumentTitle(page?: string, description?: string) {
  useEffect(() => {
    document.title = page ? `${page} — ${BASE}` : `${BASE} — SPM, AWS Cloud, Cyber Security & Application Development`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [page, description]);
}
