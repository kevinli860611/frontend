const OverviewTab = ({ latest, fundamentals }) => {
  const formatNum = (val) => (val != null ? val.toFixed(2) : '-');
  const changeColor = latest?.change >= 0 ? 'text-red-500' : 'text-green-500';

  return (
    <div className="mt-4">
      {/* 收盤價區塊 */}
      <div className="bg-white rounded-lg shadow p-6 mb-4">
        <div className="text-gray-500 text-sm">最新收盤價</div>
        <div className="flex items-baseline gap-3 mt-1">
          <span className="text-4xl font-bold">{formatNum(latest?.close)}</span>
          <span className={`text-xl ${changeColor}`}>
            {latest?.change > 0 ? '+' : ''}{formatNum(latest?.change)} ({latest?.change_percent > 0 ? '+' : ''}{formatNum(latest?.change_percent)}%)
          </span>
        </div>
        <div className="text-gray-400 text-sm mt-1">資料日期：{latest?.date}</div>
      </div>

      {/* 基本面卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-gray-500 text-sm">本益比</div>
          <div className="text-xl font-semibold mt-1">{formatNum(fundamentals?.pe_ratio)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-gray-500 text-sm">每股盈餘 (EPS)</div>
          <div className="text-xl font-semibold mt-1">{formatNum(fundamentals?.eps)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-gray-500 text-sm">股價淨值比 (P/B)</div>
          <div className="text-xl font-semibold mt-1">{formatNum(fundamentals?.pb_ratio)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-gray-500 text-sm">殖利率 (%)</div>
          <div className="text-xl font-semibold mt-1">
            {fundamentals?.dividend_yield != null ? (fundamentals.dividend_yield * 100).toFixed(2) + '%' : '-'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;