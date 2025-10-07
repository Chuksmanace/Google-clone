import React, { useEffect, useState } from 'react';
import { useSearchStore } from '../store/searchStore';
import SearchBox from '../components/SearchBox';
import SearchResult from '../components/SearchResult';
import type { SearchResultItem } from '../components/SearchResult';
import { useNavigate } from 'react-router-dom';

// Mock data for demonstration
const MOCK_RESULTS: SearchResultItem[] = [
  {
    title: 'Google',
    url: 'https://www.google.com',
    snippet: 'Google is a search engine that helps you find exactly what you are looking for.'
  },
  {
    title: 'Sinbad – A JavaScript library for building user interfaces',
    url: 'https://react.dev',
    snippet: 'React makes it painless to create interactive UIs.'
  },
  {
    title: 'Vite | Next Generation Frontend Tooling',
    url: 'https://vitejs.dev',
    snippet: 'Vite is a build tool that aims to provide a faster and leaner development experience.'
  }
];

const Results: React.FC = () => {
  const keyword = useSearchStore((state: { keyword: string }) => state.keyword);
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!keyword) {
      navigate('/');
      return;
    }
    // Simulate fetching results
    setResults(MOCK_RESULTS.filter(r => r.title.toLowerCase().includes(keyword.toLowerCase()) || r.snippet.toLowerCase().includes(keyword.toLowerCase())));
  }, [keyword, navigate]);

  const handleSearch = (query: string) => {
    // Update keyword and results
    useSearchStore.getState().setKeyword(query);
    setResults(MOCK_RESULTS.filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.snippet.toLowerCase().includes(query.toLowerCase())));
  };

  return (
    <div className="results-container">
      <SearchBox onSearch={handleSearch} initialValue={keyword} />
      <SearchResult results={results} />
    </div>
  );
};

export default Results;
