import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SearchBar from './components/SearchBar';
import StockPage from './components/StockPage';
import Watchlist from './components/Watchlist';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm p-4 flex gap-6">
          <Link to="/" className="text-blue-600 font-medium hover:underline">搜尋</Link>
          <Link to="/watchlist" className="text-blue-600 font-medium hover:underline">自選股</Link>
        </nav>
        <main className="p-4">
          <Routes>
            <Route path="/" element={<SearchBar />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/stock/:market/:symbol" element={<StockPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;