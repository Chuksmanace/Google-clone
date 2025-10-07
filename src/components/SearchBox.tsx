import React, { useState } from 'react';

interface SearchBoxProps {
  onSearch: (query: string) => void;
  initialValue?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch, initialValue = '' }) => {
  const [input, setInput] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-box">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Search Google..."
        className="search-input"
        aria-label="Search"
      />
      <button type="submit" className="search-button">Google Search</button>
    </form>
  );
};

export default SearchBox;
