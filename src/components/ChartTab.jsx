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
        background: { color: '#ffffff' },   // 純白背景
        textColor: '#333333',               // 深灰文字
      },
      grid: {
        vertLines: { color: '#e0e0e0' },   // 淡灰垂直格線
        horzLines: { color: '#e0e0e0' },   // 淡灰水平格線
      },
      crosshair: {
        mode: 1,                            // 十字游標 (自由移動)
        vertLine: { color: '#999999', style: 2, labelBackgroundColor: '#999999' },
        horzLine: { color: '#999999', style: 2, labelBackgroundColor: '#999999' },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: '#cccccc',
      },
      rightPriceScale: {
        borderColor: '#cccccc',
      },
    });

    // K 線 (蠟燭圖)
    const candleSeries = chart.addCandlestickSeries({
      upColor: '#ef4444',        // 紅漲
      downColor: '#22c55e',      // 綠跌
      borderUpColor: '#ef4444',
      borderDownColor: '#22c55e',
      wickUpColor: '#ef4444',
      wickDownColor: '#22c55e',
    });
    const candles = chartData.map((d) => ({
      time: d.date,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));
    candleSeries.setData(candles);

    // 均線 (5條，顏色醒目且對比高)
    const addMA = (field, color, lineWidth = 1.5) => {
      const maData = chartData
        .filter((d) => d[field] != null)
        .map((d) => ({
          time: d.date,
          value: d[field],
        }));
      const lineSeries = chart.addLineSeries({
        color,
        lineWidth,
        priceLineVisible: false,
        lastValueVisible: true,   // 顯示最後一筆數值
        crosshairMarkerVisible: true,
      });
      lineSeries.setData(maData);
    };

    addMA('ma5', '#f59e0b');   // 橘
    addMA('ma10', '#3b82f6');  // 藍
    addMA('ma20', '#ec4899');  // 粉
    addMA('ma60', '#10b981');  // 綠
    addMA('ma240', '#8b5cf6'); // 紫

    // 成交量柱狀圖（紅漲綠跌）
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
      color: d.close >= d.open ? 'rgba(239, 68, 68, 0.5)' : 'rgba(34, 197, 94, 0.5)',
    }));
    volumeSeries.setData(volumes);

    // 預設顯示近 3 個月
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    const fromDate = threeMonthsAgo.toISOString().split('T')[0];
    if (chartData.length > 0) {
      chart.timeScale().setVisibleRange({
        from: fromDate,
        to: chartData[chartData.length - 1].date,
      });
    }

    // 響應式寬度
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