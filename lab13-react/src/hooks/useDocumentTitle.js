import { useEffect } from 'react';

// Sets the browser tab title and restores the old one when the component is removed.
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
