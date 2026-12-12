// Simulated market data for the trading dashboard. Everything here is static
// sample data except the deterministic series and order-book builders, which
// produce repeatable values from a seed so the page looks like a live book
// without pretending to be one.
//
// This file is the data source for /trading.html.

export const TRADING_TIMEFRAMES = ['1m', '5m', '15m', '1H', '1D', '1W', '1M', '1Y'];

export const TIMEFRAME_LABELS = {
  '1m': ['-60m', '-45m', '-30m', '-15m', 'Now'],
  '5m': ['-6h', '-4h', '-2h', '-1h', 'Now'],
  '15m': ['-16h', '-12h', '-8h', '-4h', 'Now'],
  '1H': ['-24h', '-18h', '-12h', '-6h', 'Now'],
  '1D': ['00:00', '06:00', '12:00', '18:00', 'Now'],
  '1W': ['Mon', 'Wed', 'Fri', 'Sun', 'Now'],
  '1M': ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Now'],
  '1Y': ['Jan', 'Apr', 'Jul', 'Oct', 'Now'],
};

export const INSTRUMENTS = [
  {
    symbol: 'BTC-USD',
    name: 'Bitcoin',
    price: 67432.1,
    prevClose: 65842.1,
    open: 65845.3,
    change: 2.41,
    high: 68120.4,
    low: 65980.2,
    volume: '28.4B',
    digits: 2,
    bookUnit: 0.15,
  },
  {
    symbol: 'ETH-USD',
    name: 'Ethereum',
    price: 3521.8,
    prevClose: 3482.8,
    open: 3482.7,
    change: 1.12,
    high: 3568.4,
    low: 3447.1,
    volume: '14.1B',
    digits: 2,
    bookUnit: 3,
  },
  {
    symbol: 'SOL-USD',
    name: 'Solana',
    price: 172.64,
    prevClose: 174.1,
    open: 174.1,
    change: -0.84,
    high: 176.4,
    low: 169.8,
    volume: '3.2B',
    digits: 2,
    bookUnit: 25,
  },
  {
    symbol: 'AAPL',
    name: 'Apple',
    price: 214.32,
    prevClose: 215.64,
    open: 215.62,
    change: -0.61,
    high: 216.1,
    low: 212.8,
    volume: '48.2M',
    digits: 2,
    bookUnit: 80,
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA',
    price: 132.58,
    prevClose: 128.42,
    open: 128.45,
    change: 3.24,
    high: 133.9,
    low: 128.4,
    volume: '312M',
    digits: 2,
    bookUnit: 120,
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft',
    price: 428.9,
    prevClose: 427.11,
    open: 427.1,
    change: 0.42,
    high: 430.2,
    low: 425.1,
    volume: '21.6M',
    digits: 2,
    bookUnit: 60,
  },
  {
    symbol: 'TSLA',
    name: 'Tesla',
    price: 248.5,
    prevClose: 253.83,
    open: 253.8,
    change: -2.1,
    high: 255.3,
    low: 246.8,
    volume: '96.4M',
    digits: 2,
    bookUnit: 90,
  },
  {
    symbol: 'EUR-USD',
    name: 'Euro / Dollar',
    price: 1.0842,
    prevClose: 1.0822,
    open: 1.0822,
    change: 0.18,
    high: 1.0871,
    low: 1.0812,
    volume: '92.4B',
    digits: 4,
    bookUnit: 250000,
  },
];

export const INITIAL_POSITIONS = [
  { symbol: 'ETH-USD', qty: 2.5, entry: 3320.4 },
  { symbol: 'AAPL', qty: 40, entry: 208.1 },
];

export const INITIAL_ORDERS = [
  { id: 'ORD-1042', symbol: 'BTC-USD', side: 'Buy', type: 'Limit', qty: 0.05, price: 65000 },
];

const FRAME_CONFIG = {
  '1m': { count: 60, volatility: 0.00045 },
  '5m': { count: 72, volatility: 0.0009 },
  '15m': { count: 64, volatility: 0.0013 },
  '1H': { count: 24, volatility: 0.0018 },
  '1D': { count: 48, volatility: 0.003 },
  '1W': { count: 56, volatility: 0.007 },
  '1M': { count: 60, volatility: 0.014 },
  '1Y': { count: 72, volatility: 0.032 },
};

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildMarketSeries(instrument, timeframe) {
  const config = FRAME_CONFIG[timeframe] ?? FRAME_CONFIG['1D'];
  const random = mulberry32(hashString(`${instrument.symbol}:${timeframe}`));
  const changeScale = {
    '1m': 1 / 1440,
    '5m': 5 / 1440,
    '15m': 15 / 1440,
    '1H': 1 / 24,
    '1D': 1,
    '1W': 5,
    '1M': 20,
    '1Y': 30,
  }[timeframe] ?? 1;
  const frameChange = (instrument.price - instrument.prevClose) * changeScale;
  const startPrice = instrument.price - frameChange;
  const raw = [0];
  for (let index = 1; index < config.count; index += 1) {
    raw.push(raw[index - 1] + (random() * 2 - 1) * config.volatility * instrument.price);
  }
  const endWiggle = raw[raw.length - 1];
  const closes = raw.map((wiggle, index) => {
    const progress = index / (config.count - 1);
    const bridge = wiggle - endWiggle * progress;
    return startPrice + (instrument.price - startPrice) * progress + bridge;
  });
  closes[closes.length - 1] = instrument.price;

  return closes.map((close, index) => {
    const open = index === 0 ? startPrice : closes[index - 1];
    const wick = config.volatility * instrument.price * 0.55;
    const volumeBase = Number.parseFloat(instrument.volume) || 1;
    return {
      open,
      close,
      high: Math.max(open, close) + random() * wick,
      low: Math.min(open, close) - random() * wick,
      volume: Math.round((volumeBase * 1_000_000 * (0.45 + random() * 0.9)) / config.count),
    };
  });
}

export function buildOrderBook(instrument) {
  const random = mulberry32(hashString(`${instrument.symbol}:book`));
  const step = instrument.price * (instrument.digits === 4 ? 0.00008 : 0.0003);
  const makeLevel = (offset) => ({
    price: instrument.price + step * offset,
    size: instrument.bookUnit * (0.4 + random() * 0.9),
    depth: 16 + random() * 78,
  });

  const asks = Array.from({ length: 6 }, (_, index) => makeLevel(6 - index));
  const bids = Array.from({ length: 6 }, (_, index) => makeLevel(-(index + 1)));
  return { asks, bids, spread: step * 2 };
}