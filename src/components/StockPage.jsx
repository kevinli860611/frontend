import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStockData } from './api/stockApi';
import OverviewTab from './OverviewTab';
import ChartTab from './ChartTab';

const StockPage = () => {
  const { market, symbol } = useParams();
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await getStockData(symbol, market);
        setStockData(response.data);
      } catch (err) {
        console.error('取得股票資料失敗', err);
        setError('資料暫時無法取得，請稍後再試');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [symbol, market]);

  if (loading) {
    return <div className="text-center mt-10 text-gray-500">載入中...</div>;
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => window.location.reload()}
        >
          重新整理
        </button>
      </div>
    );
  }

  if (!stockData) return null;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-2">
        {stockData.symbol} <span className="text-sm text-gray-500">({stockData.market === 'us' ? '美股' : '台股'})</span>
      </h1>
      <Tabs>
        <TabList>
          <Tab>即時概況</Tab>
          <Tab>技術圖表</Tab>
        </TabList>

        <TabPanel>
          <OverviewTab
            latest={stockData.latest}
            fundamentals={stockData.fundamentals}
          />
        </TabPanel>
        <TabPanel>
          <ChartTab chartData={stockData.chart_data} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default StockPage;