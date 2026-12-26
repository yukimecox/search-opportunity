import { useRandomPage } from "../Services/useRandomPage";

const SearchTopText = () => {
  const {
    data: result,
    isPending, isError
  } = useRandomPage();
  
  return (
    <section className="text-4xl font-bold mb-2">
      <span>Might you be interested in </span>
      {isPending? (
        <span>waiting for something to load...</span>
      ) : (isError || !result)? (
        <span>a page that has failed</span>
      ) : (
        <a href={result.url} target="_blank" rel="noopener noreferrer">
          {result.title}
        </a>
      )}?
    </section>
  );
};

export default SearchTopText;