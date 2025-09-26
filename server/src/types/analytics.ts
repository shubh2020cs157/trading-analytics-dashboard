export interface Trade {
  id: string;
  symbol: string;
  side: 'long' | 'short';
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  entryTime: string;
  exitTime: string;
  pnl: number;
  pnlPercentage: number;
  isWin: boolean;
}

export interface AnalyticsData {
  winRate: number;
  profitFactor: number;
  averageReturn: number;
  maxDrawdown: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  longestWinStreak: number;
  longestLossStreak: number;
  sharpeRatio: number;
  totalPnL: number;
  totalPnLPercentage: number;
  recentTrades: Trade[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
