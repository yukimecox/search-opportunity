import { AiOutlineLoading } from "react-icons/ai";

type SearchQueryProps = {
  value: string;
  onChange: (value: string) => void;
  isLoading: boolean;
  isOpen: boolean;
};

const SearchQuery = ({ value, onChange, isLoading, isOpen }: SearchQueryProps) => {
  return (
    <section className={`
      bg-search-bar-bg flex justify-between items-center px-3 py-1.5 
      ${isOpen? "rounded-t-lg rounded-b-none" : "rounded-lg"}
    `}>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)} 
        type="text" 
        placeholder="search..."
        className="text-xl flex-1 focus:outline-none focus:ring-0"
      />
      {isLoading && (
        <span className="inline-block animate-spin" aria-label="Searching">
          <AiOutlineLoading />
        </span>
      )}
    </section>
  );
};

export default SearchQuery;