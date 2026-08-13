import { useCallback, useEffect, useState } from "react";
import { Search, X } from "lucide-react";

const SearchBar = ({ placeholder = "Search...", onSearch, delay = 400 }) => {
  const [value, setValue] = useState("");

  const handleSearch = useCallback(() => {
    onSearch?.(value.trim());
  }, [onSearch, value]);

  useEffect(() => {
    const timer = setTimeout(handleSearch, delay);
    return () => clearTimeout(timer);
  }, [handleSearch, delay]);

  return (
    <div className="relative w-full max-w-sm">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-8 py-2 rounded-lg border border-gray-200 bg-gray-50
                   text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
      />
      {value && (
        <button
          onClick={() => setValue("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;