import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBox from '../components/SearchBox';
import { useSearchStore } from '../store/searchStore';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const setKeyword = useSearchStore((state: { setKeyword: (keyword: string) => void }) => state.setKeyword);

  const handleSearch = (query: string) => {
    setKeyword(query);
    navigate('/results');
  };

  return (
    <div className="home-container">
      <div className="google-logo">
        <span style={{ color: '#4285f4' }}>G</span>
        <span style={{ color: '#ea4335' }}>o</span>
        <span style={{ color: '#fbbc05' }}>o</span>
        <span style={{ color: '#4285f4' }}>g</span>
        <span style={{ color: '#34a853' }}>l</span>
        <span style={{ color: '#ea4335' }}>e</span>
      </div>
      <SearchBox onSearch={handleSearch} />
    </div>
  );
};

export default Home;
