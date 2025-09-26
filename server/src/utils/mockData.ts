import { AnalyticsData, Trade } from '../types/analytics';

// Generate realistic trading symbols
const SYMBOLS = [
  'AAPL',
  'GOOGL',
  'MSFT',
  'TSLA',
  'AMZN',
  'META',
  'NVDA',
  'NFLX',
  'AMD',
  'INTC',
];

// Generate random date within last 30 days
const getRandomDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

// Generate a single trade
const generateTrade = (id: number): Trade => {
  const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  const side = Math.random() > 0.5 ? 'long' : 'short';
  const entryPrice = Math.random() * 500 + 50; // $50-$550
  const priceChange = (Math.random() - 0.4) * 0.2; // -20% to +20% with slight bias toward losses
  const exitPrice = entryPrice * (1 + priceChange);
  const quantity = Math.floor(Math.random() * 100) + 1;

  const pnl =
    side === 'long'
      ? (exitPrice - entryPrice) * quantity
      : (entryPrice - exitPrice) * quantity;

  const pnlPercentage = (pnl / (entryPrice * quantity)) * 100;
  const isWin = pnl > 0;

  return {
    id: `trade_${id}`,
    symbol,
    side,
    entryPrice: Math.round(entryPrice * 100) / 100,
    exitPrice: Math.round(exitPrice * 100) / 100,
    quantity,
    entryTime: getRandomDate(Math.floor(Math.random() * 30)),
    exitTime: getRandomDate(Math.floor(Math.random() * 10)),
    pnl: Math.round(pnl * 100) / 100,
    pnlPercentage: Math.round(pnlPercentage * 100) / 100,
    isWin,
  };
};

// Generate analytics data
export const generateAnalyticsData = (): AnalyticsData => {
  const totalTrades = Math.floor(Math.random() * 200) + 50; // 50-250 trades
  const trades: Trade[] = [];

  // Generate all trades
  for (let i = 0; i < totalTrades; i++) {
    trades.push(generateTrade(i));
  }

  // Calculate metrics
  const winningTrades = trades.filter(trade => trade.isWin).length;
  const losingTrades = totalTrades - winningTrades;
  const winRate = (winningTrades / totalTrades) * 100;

  const totalPnL = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const totalPnLPercentage =
    trades.reduce((sum, trade) => sum + trade.pnlPercentage, 0) / totalTrades;

  const grossProfit = trades
    .filter(trade => trade.pnl > 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);
  const grossLoss = Math.abs(
    trades
      .filter(trade => trade.pnl < 0)
      .reduce((sum, trade) => sum + trade.pnl, 0)
  );
  const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : 0;

  const averageReturn =
    trades.reduce((sum, trade) => sum + trade.pnlPercentage, 0) / totalTrades;

  // Calculate drawdown (simplified)
  let maxDrawdown = 0;
  let peak = 0;
  let runningPnL = 0;

  trades.forEach(trade => {
    runningPnL += trade.pnl;
    if (runningPnL > peak) {
      peak = runningPnL;
    }
    const drawdown = ((peak - runningPnL) / Math.abs(peak)) * 100;
    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown;
    }
  });

  // Calculate streaks
  let currentWinStreak = 0;
  let currentLossStreak = 0;
  let longestWinStreak = 0;
  let longestLossStreak = 0;

  trades.forEach(trade => {
    if (trade.isWin) {
      currentWinStreak++;
      currentLossStreak = 0;
      if (currentWinStreak > longestWinStreak) {
        longestWinStreak = currentWinStreak;
      }
    } else {
      currentLossStreak++;
      currentWinStreak = 0;
      if (currentLossStreak > longestLossStreak) {
        longestLossStreak = currentLossStreak;
      }
    }
  });

  // Mock Sharpe ratio (realistic range for trading)
  const sharpeRatio = (Math.random() - 0.3) * 3; // -0.9 to 2.1

  // Get recent 10 trades
  const recentTrades = trades
    .sort(
      (a, b) => new Date(b.exitTime).getTime() - new Date(a.exitTime).getTime()
    )
    .slice(0, 10);

  return {
    winRate: Math.round(winRate * 100) / 100,
    profitFactor: Math.round(profitFactor * 100) / 100,
    averageReturn: Math.round(averageReturn * 100) / 100,
    maxDrawdown: Math.round(maxDrawdown * 100) / 100,
    totalTrades,
    winningTrades,
    losingTrades,
    longestWinStreak,
    longestLossStreak,
    sharpeRatio: Math.round(sharpeRatio * 100) / 100,
    totalPnL: Math.round(totalPnL * 100) / 100,
    totalPnLPercentage: Math.round(totalPnLPercentage * 100) / 100,
    recentTrades,
  };
};
