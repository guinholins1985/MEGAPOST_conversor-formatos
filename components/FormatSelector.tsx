import React, { useState, useMemo, useRef, useEffect } from 'react';
import { IMAGE_FORMATS } from '../constants';

interface FormatSelectorProps {
  selectedFormat: string;
  onFormatChange: (format: string) => void;
  currentFormat: string;
}

const ChevronDownIcon: React.FC<{ open: boolean }> = ({ open }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


export const FormatSelector: React.FC<FormatSelectorProps> = ({ selectedFormat, onFormatChange, currentFormat }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredFormats = useMemo(() => {
    if (!query) {
      return IMAGE_FORMATS;
    }
    return IMAGE_FORMATS.filter(format =>
      format.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleSelectFormat = (format: string) => {
    onFormatChange(format);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor="format-select-input" className="block text-sm font-medium text-slate-300 mb-2">
        Converter para:
      </label>
      <div className="relative">
        <input
          id="format-select-input"
          type="text"
          value={isOpen ? query : (selectedFormat || '')}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Buscar formato..."
          className="block w-full pl-3 pr-10 py-3 text-base bg-slate-700 border-slate-600 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md"
        />
        <button 
            type="button" 
            onClick={() => setIsOpen(!isOpen)}
            className="absolute inset-y-0 right-0 flex items-center pr-3"
        >
          <ChevronDownIcon open={isOpen} />
        </button>
      </div>

      {isOpen && (
        <ul className="absolute z-10 w-full mt-1 bg-slate-800 shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {filteredFormats.length > 0 ? (
            filteredFormats.map((format) => {
              const isCurrent = format === currentFormat;
              return (
                <li
                  key={format}
                  onClick={() => handleSelectFormat(format)}
                  className="select-none relative py-2 pl-3 pr-9 text-slate-200 cursor-pointer hover:bg-purple-600"
                >
                  {format}
                  {isCurrent && <span className="text-xs ml-2 text-slate-400">(atual)</span>}
                </li>
              );
            })
          ) : (
            <li className="text-slate-400 cursor-default select-none relative py-2 pl-3 pr-9">
              Nenhum formato encontrado
            </li>
          )}
        </ul>
      )}
    </div>
  );
};