import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Watchlist = () => {
  const [stocks, setStocks] = useState([]);

  // 讀取 localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    // 排序：由新到舊
    saved.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
    setStocks(saved);
  }, []);

  // 刪除股票
  const removeStock = (symbol, market) => {
    const updated = stocks.filter((s) => !(s.symbol === symbol && s.market === market));
    setStocks(updated);
    localStorage.setItem('watchlist', JSON.stringify(updated));
  };

  // 加入自選（可由外部呼叫，此處提供一個簡易輸入）
  const addStock = (symbol, market) => {
    if (stocks.some((s) => s.symbol === symbol && s.market === market)) return;
    const newStock = { symbol, market, addedAt: new Date().toISOString() };
    const updated = [newStock, ...stocks];
    setStocks(updated);
    localStorage.setItem('watchlist', JSON.stringify(updated));
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">自選股清單</h2>
      {/* 簡易加入區塊 */}
      <div className="flex gap-2 mb-4">
        <input
          id="addSymbol"
          className="border px-2 py-1 rounded w-32"
          placeholder="代號 (如 AAPL)"
        />
        <select id="addMarket" className="border px-2 py-1 rounded">
          <option value="us">美股</option>
          <option value="tw">台股</option>
        </select>
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          onClick={() => {
            const symbol = document.getElementById('addSymbol').value.trim().toUpperCase();
            const market = document.getElementById('addMarket').value;
            if (symbol) {
              addStock(symbol, market);
              document.getElementById('addSymbol').value = '';
            }
          }}
        >
          加入
        </button>
      </div>

      {stocks.length === 0 ? (
        <p className="text-gray-500">尚無自選股</p>
      ) : (
        <ul className="space-y-2">
          {stocks.map((stock) => (
            <li
              key={`${stock.market}-${stock.symbol}`}
              className="flex justify-between items-center bg-white rounded-lg shadow p-3"
            >
              <Link
                to={`/stock/${stock.market}/${stock.symbol}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {stock.symbol}
                <span className="ml-2 text-xs text-gray-500">
                  ({stock.market === 'us' ? '美股' : '台股'})
                </span>
                <span className="ml-2 text-xs text-gray-400">
                  加入時間：{new Date(stock.addedAt).toLocaleDateString()}
                </span>
              </Link>
              <button
                onClick={() => removeStock(stock.symbol, stock.market)}
                className="text-red-400 hover:text-red-600 ml-4"
              >
                移除
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Watchlist;