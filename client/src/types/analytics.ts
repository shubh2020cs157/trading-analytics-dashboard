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
  winRate: number | null;
  profitFactor: number | null;
  averageReturn: number | null;
  maxDrawdown: number | null;
  totalTrades: number | null;
  winningTrades: number | null;
  losingTrades: number | null;
  longestWinStreak: number | null;
  longestLossStreak: number | null;
  sharpeRatio: number | null;
  totalPnL: number | null;
  totalPnLPercentage: number | null;
  recentTrades: Trade[] | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
