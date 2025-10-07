import React from 'react';

export interface SearchResultItem {
  title: string;
  url: string;
  snippet: string;
}

interface SearchResultProps {
  results: SearchResultItem[];
}

const SearchResult: React.FC<SearchResultProps> = ({ results }) => (
  <div className="results-list">
    {results.map((result, idx) => (
      <div className="result-item" key={idx}>
        <a href={result.url} className="result-title" target="_blank" rel="noopener noreferrer">{result.title}</a>
        <div className="result-url">{result.url}</div>
        <div className="result-snippet">{result.snippet}</div>
      </div>
    ))}
  </div>
);

export default SearchResult;
