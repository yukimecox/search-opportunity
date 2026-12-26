import { useQuery } from "@tanstack/react-query";
import { RandomApiResponseSchema, RandomPageSchema } from "../types/search";

async function generateRandomPage(signal: AbortSignal) {
  const params = new URLSearchParams({ 
    action: "query",
    format: "json",
    list: "random",
    rnlimit: "1",
    rnnamespace: "0",
    origin: "*"
  });

  const response = await fetch(
    `https://en.wikipedia.org/w/api.php?${params}`,
    { signal }
  );
  if (!response.ok) throw new Error("Failed to fetch a random page");

  const { query: { random } } = RandomApiResponseSchema.parse(await response.json());
  const page = random[0];
  if (!page) throw new Error("Wikipedia returned no random page.");

  return RandomPageSchema.parse({
    title: page.title,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`
  });
};

export function useRandomPage() {
  return useQuery({
    queryKey: ["random"],
    queryFn: ({ signal }) => generateRandomPage(signal),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false
  });
};