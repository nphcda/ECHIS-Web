interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  return (
    <div className="flex items-center gap-4">
      <p className="text-primary">Search</p>
      <input
        type="text"
        placeholder="house number, ward, state."
        className="rounded-md border border-gray-300 pl-4 pr-10 py-2 w-full onfocus:none outline-primary"
        onChange={(e) => onSearch(e.target.value)}
      />

      <button className="rounded-lg bg-primary px-4 py-1 text-white cursor-pointer">
        Search
      </button>
    </div>
  );
};
