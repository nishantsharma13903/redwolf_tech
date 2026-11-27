
import { Search, X } from "lucide-react";

interface ProductSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

function ProductSearch({
  searchTerm,
  onSearchChange,
}: ProductSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94887c]" />

      <input
        type="text"
        placeholder="Search products by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94887c] hover:text-[#514336]"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export default ProductSearch;
