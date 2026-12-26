import { useState } from "react";
import SearchQuery from "../Components/SearchQuery";
import SearchResults from "../Components/SearchResults";
import SearchTopText from "../Components/SearchTopText";
import usePagesQuery from "../Services/usePagesQuery";
import useDebounce from "../Hooks/useDebounce";
import SearchError from "../Components/Skeletons/ErrorSkeleton/SearchError";

function Home() {
  const [query, setQuery] = useState("");
  const debouncedSearch = useDebounce(query);
  const {
    data: results = [],
    isFetching, isError
  } = usePagesQuery(debouncedSearch);
  
  const search = query.trim();
  const isDebouncing = search !== "" && search !== debouncedSearch;
  const searchSettled = search.length > 0 && !isDebouncing;
  const showError = searchSettled && isError;
  const showResults = searchSettled && !isError && results.length > 0;
  return (
    <main className="bg-main-bg min-h-screen centre">
      <article>
        <SearchTopText />
        <article className="relative">
          <SearchQuery 
            value={query} 
            onChange={setQuery}
            isLoading={isDebouncing || isFetching} 
            isOpen={showResults}
          />
          {showError && <SearchError />}
          {showResults && (
            <section className="search-absolute">
              <SearchResults results={results} />
            </section>
          )}
        </article>
      </article>
    </main>
  );
};

export default Home;