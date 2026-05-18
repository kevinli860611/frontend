import axios from 'axios';

export const searchStocks = (keyword) => axios.get(`/api/search?q=${keyword}`);
export const getStockData = (symbol, market) => axios.get(`/api/stock?symbol=${symbol}&market=${market}`);
