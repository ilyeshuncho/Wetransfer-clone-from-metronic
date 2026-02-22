'use client';

import { FC, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SearchBarProps } from '@/types/header';

export const SearchBar: FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search...',
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch && query.trim()) {
        onSearch(query);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleClear = () => {
    setQuery('');
    setIsExpanded(false);
    inputRef.current?.blur();
  };

  const handleFocus = () => {
    setIsFocused(true);
    setIsExpanded(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!query.trim()) {
      setIsExpanded(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`flex items-center bg-white border rounded-xl transition-all duration-300 ease-in-out ${
          isFocused
            ? 'border-blue-500 shadow-lg shadow-blue-100'
            : 'border-gray-200'
        } ${isExpanded ? 'w-64' : 'w-12'}`}
      >
        <button
          onClick={() => !isExpanded && inputRef.current?.focus()}
          className={`p-3 rounded-l-xl transition-colors ${
            isExpanded ? 'hover:bg-gray-50' : 'hover:bg-gray-100'
          }`}
          aria-label="Search"
        >
          <Search
            className={`h-5 w-5 transition-colors ${
              isFocused ? 'text-blue-500' : 'text-gray-400'
            }`}
          />
        </button>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isExpanded ? placeholder : ''}
          className={`bg-transparent border-none outline-none transition-all duration-300 ease-in-out ${
            isExpanded ? 'w-full px-2 py-3' : 'w-0 p-0'
          }`}
          aria-label="Search input"
        />

        {isExpanded && query && (
          <button
            onClick={handleClear}
            className="p-2 hover:bg-gray-100 rounded-r-xl transition-colors"
            aria-label="Clear search"
          >
            <X className="h-4 w-4 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  );
};
