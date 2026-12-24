import SearchQuery from "../Components/SearchQuery";
import SearchResults from "../Components/SearchResults";
import SearchTopText from "../Components/SearchTopText";

function Home() {
  return (
    <main className="bg-main-bg min-h-screen centre">
      <article>
        <SearchTopText />
        <div>
          <SearchQuery />
          <div>
            <SearchResults />
          </div>
        </div>
      </article>
    </main>
  );
};

export default Home;