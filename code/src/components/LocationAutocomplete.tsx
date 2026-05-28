"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';

export interface LocationResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State/Province
}

interface LocationAutocompleteProps {
  onSelect: (location: LocationResult | null) => void;
  placeholder?: string;
  className?: string;
  defaultValue?: string;
}

export function LocationAutocomplete({ 
  onSelect, 
  placeholder = "Search for a city...",
  className = "",
  defaultValue = ""
}: LocationAutocompleteProps) {
  const [query, setQuery] = useState(defaultValue);
  const [results, setResults] = useState<LocationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Debounced search
  useEffect(() => {
    const searchCities = async () => {
      if (!query.trim() || query.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          name: query,
          count: '5',
          language: 'en',
          format: 'json'
        });

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
        if (!response.ok) throw new Error("Failed to fetch");
        
        const data = await response.json();
        
        if (data.results) {
          setResults(data.results);
          setIsOpen(true);
        } else {
          setResults([]);
          setIsOpen(true);
        }
      } catch (error) {
        console.error("Error searching locations:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimeout = setTimeout(() => {
      searchCities();
    }, 300); // 300ms delay

    return () => clearTimeout(debounceTimeout);
  }, [query]);

  const handleSelect = (location: LocationResult) => {
    const locationString = `${location.name}${location.admin1 ? `, ${location.admin1}` : ''}, ${location.country}`;
    setQuery(locationString);
    setIsOpen(false);
    onSelect(location);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    onSelect(null);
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
          onChange={(e) => {
            setQuery(e.target.value);
            if (!e.target.value) onSelect(null);
          }}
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
              {results.map((location) => (
                <li 
                  key={location.id}
                  onClick={() => handleSelect(location)}
                  className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 cursor-pointer flex items-start gap-3 transition-colors"
                >
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5 shrink-0" />
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {location.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {[location.admin1, location.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
              No locations found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
