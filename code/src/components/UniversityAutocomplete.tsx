"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, GraduationCap, Loader2, X } from 'lucide-react';

export interface UniversityResult {
  name: string;
  country: string;
  domains?: string[];
  web_pages?: string[];
  "state-province"?: string | null;
}

interface UniversityAutocompleteProps {
  onSelect: (university: string | null) => void;
  placeholder?: string;
  className?: string;
  defaultValue?: string;
}

export function UniversityAutocomplete({ 
  onSelect, 
  placeholder = "Search for a university...",
  className = "",
  defaultValue = ""
}: UniversityAutocompleteProps) {
  const [query, setQuery] = useState(defaultValue);
  const [results, setResults] = useState<UniversityResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const skipSearchRef = useRef(false);
  const isMounted = useRef(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle defaultValue changes from parent (e.g. async load)
  useEffect(() => {
    if (defaultValue && defaultValue !== query && !isMounted.current) {
      skipSearchRef.current = true;
      setQuery(defaultValue);
    }
    isMounted.current = true;
  }, [defaultValue]);

  // Debounced search
  useEffect(() => {
    const searchUniversities = async () => {
      if (skipSearchRef.current) {
        skipSearchRef.current = false;
        return;
      }

      if (!query.trim() || query.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          name: query,
        });

        // Limit results to top 15 on the client side since the API doesn't support limit parameter
        const response = await fetch(`http://universities.hipolabs.com/search?${params.toString()}`);
        if (!response.ok) throw new Error("Failed to fetch");
        
        const data = (await response.json()) as UniversityResult[];
        
        if (data && data.length > 0) {
          setResults(data.slice(0, 15));
          setIsOpen(true);
        } else {
          setResults([]);
          setIsOpen(true);
        }
      } catch (error) {
        console.error("Error searching universities:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimeout = setTimeout(() => {
      searchUniversities();
    }, 400); // 400ms delay

    return () => clearTimeout(debounceTimeout);
  }, [query]);

  const handleSelect = (university: UniversityResult) => {
    skipSearchRef.current = true;
    setQuery(university.name);
    setIsOpen(false);
    onSelect(university.name);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    onSelect(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    skipSearchRef.current = false;
    const val = e.target.value;
    setQuery(val);
    if (!val) {
        onSelect(null);
    } else {
        // If the user types a custom name and doesn't select from the dropdown, we still want to save what they type
        onSelect(val);
    }
  };

  return (
    <div className={`relative w-full ${className}`} ref={dropdownRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-10 py-2.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-white transition-colors"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          {isLoading ? (
            <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
          ) : query ? (
            <button 
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Dropdown Results */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg shadow-lg overflow-hidden">
          {results.length > 0 ? (
            <ul className="max-h-60 overflow-auto divide-y divide-gray-100 dark:divide-zinc-800">
              {results.map((uni, idx) => (
                <li 
                  key={`${uni.name}-${idx}`}
                  onClick={() => handleSelect(uni)}
                  className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 cursor-pointer flex items-start gap-3 transition-colors"
                >
                  <GraduationCap className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {uni.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {[uni["state-province"], uni.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
              No universities found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
