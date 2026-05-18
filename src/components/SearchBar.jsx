import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchStocks } from './api/stockApi';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const debounceRef = useRef(null);

  // 當 query 改變時，延遲 300ms 後打 API
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.trim().length < 2) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const response = await searchStocks(query);
        setResults(response.data.results || []);
        setShowDropdown(true);
      } catch (err) {
        console.error('搜尋失敗', err);
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const handleSelect = (stock) => {
    setQuery('');
    setShowDropdown(false);
    navigate(`/stock/${stock.market}/${stock.symbol}`);
  };

  return (
    <div className="relative w-full max-w-xl mx-auto mt-4">
      <input
        type="text"
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="輸入美股或台股代號 / 名稱..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => results.length > 0 && setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
      />
      {showDropdown && results.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border border-gray-200 mt-1 rounded-md shadow-lg max-h-60 overflow-auto">
          {results.map((stock, index) => (
            <li
              key={`${stock.symbol}-${index}`}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer flex justify-between items-center"
              onMouseDown={() => handleSelect(stock)}
            >
              <div>
                <span className="font-medium">{stock.symbol}</span>
                <span className="text-gray-500 ml-2">{stock.name}</span>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded ${
                stock.market === 'us' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
              }`}>
                {stock.market === 'us' ? '美股' : '台股'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;