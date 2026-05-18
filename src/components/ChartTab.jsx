import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

const ChartTab = ({ chartData }) => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    if (!chartData || chartData.length === 0) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 500,
      layout: {
        background: '#ffffff',
        textColor: '#333',
      },
      grid: {
        vertLines: { color: '#f0f0f0' },
        horzLines: { color: '#f0f0f0' },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    });

    // K 線圖
    const candleSeries = chart.addCandlestickSeries();
    const candles = chartData.map((d) => ({
      time: d.date,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));
    candleSeries.setData(candles);

    // 均線
    const addMA = (field, color) => {
      const maData = chartData
        .filter((d) => d[field] != null)
        .map((d) => ({
          time: d.date,
          value: d[field],
        }));
      const lineSeries = chart.addLineSeries({
        color,
        lineWidth: 1,
        priceLineVisible: false,
      });
      lineSeries.setData(maData);
    };

    addMA('ma5', '#FF9800');
    addMA('ma10', '#2196F3');
    addMA('ma20', '#E91E63');
    addMA('ma60', '#4CAF50');
    addMA('ma240', '#9C27B0');

    // 成交量柱狀圖
    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    });
    chart.priceScale('').applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    const volumes = chartData.map((d) => ({
      time: d.date,
      value: d.volume,
      color: d.close >= d.open ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 150, 0, 0.5)',
    }));
    volumeSeries.setData(volumes);

    // 預設顯示近 3 個月
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    const fromDate = threeMonthsAgo.toISOString().split('T')[0];
    chart.timeScale().setVisibleRange({
      from: fromDate,
      to: chartData[chartData.length - 1].date,
    });

    const handleResize = () => {
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [chartData]);

  return (
    <div className="mt-4 bg-white rounded-lg shadow p-2">
      <div ref={chartContainerRef} style={{ width: '100%' }} />
    </div>
  );
};

export default ChartTab;