import { useRandomPage } from "../Services/useRandomPage";
import RandomPageError from "./Skeletons/ErrorSkeleton/RandomPageError";
import RandomPageLoading from "./Skeletons/LoadingSkeleton/RandomPageLoading";

const SearchTopText = () => {
  const {
    data: result,
    isPending, isError
  } = useRandomPage();
  
  return (
    <section className="text-4xl font-bold mb-2">
      <span>Might you be interested in </span>
      {isPending? (
        <RandomPageLoading />
      ) : (isError || !result)? (
        <RandomPageError />
      ) : (
        <a href={result.url} target="_blank" rel="noopener noreferrer">
          {result.title}
        </a>
      )}?
    </section>
  );
};

export default SearchTopText;