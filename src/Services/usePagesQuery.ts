import { useQuery } from "@tanstack/react-query";
import { SearchResponseSchema } from "../types/search";

async function searchPages(search: string, signal: AbortSignal) {
  const params = new URLSearchParams({ q: search, limit: "7" });
  const response = await fetch(
    `https://en.wikipedia.org/w/rest.php/v1/search/title?${params}`,
    { signal }
  );
  if (!response.ok) throw new Error("Failed to fetch Wikipedia pages.");

  const { pages } = SearchResponseSchema.parse(await response.json());
  return pages.map((page) => ({
    id: page.id,
    title: page.title,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.key)}`
  })).sort((a, b) => a.title.localeCompare(b.title));
};
function usePagesQuery(query: string) {
  const search = query.trim();
  return useQuery({
    queryKey: ["pages", search],
    queryFn: ({ signal }) => searchPages(search, signal),
    enabled: search.length > 0
  });
};

export default usePagesQuery;