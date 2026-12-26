import { useEffect, useState } from "react";

export function useDebounce(search: string, delay = 300) {
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    if (!search) {
      setDebouncedSearch("");
      return;
    }

    const timer = window.setTimeout(() => setDebouncedSearch(search), delay);
    return () => window.clearTimeout(timer);
  }, [search, delay]);

  return search? debouncedSearch : "";
};

export default useDebounce;