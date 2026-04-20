import React, { useRef, useEffect, useCallback } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

/**
 * Debounced search input with clear button
 */
const SearchBar = React.memo(({ value, onChange, resultCount }) => {
  const inputRef = useRef(null);

  // Focus search input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleClear = useCallback(() => {
    onChange('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [onChange]);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-10 pr-10 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all"
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>
      {value && resultCount !== undefined && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 ml-1">
          Showing {resultCount} result{resultCount !== 1 ? 's' : ''} for "{value}"
        </p>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
