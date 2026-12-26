import type { PageResult } from "../types/search";
import { BsBoxArrowUpRight } from "react-icons/bs";

const SearchResults = ({ results }: {results: PageResult[]}) => {
  return (
    <ul className="bg-search-bar-bg px-1 py-1.5 cursor-pointer rounded-b-xl">
      {results.map((result) => (
        <li 
          key={result.id} 
          className="flex justify-between items-center px-3 py-1 rounded-md hover:bg-search-bar-bg-hl"
        >
          <a href={result.url} target="_blank" rel="noopener noreferrer">{result.title}</a>
          <span>
            <BsBoxArrowUpRight />
          </span>
        </li>
      ))}
    </ul>
  );
};

export default SearchResults;