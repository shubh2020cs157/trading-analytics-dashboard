import React from 'react';
import {
  Target,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Activity,
  DollarSign,
  Award,
  AlertTriangle,
} from 'lucide-react';
import { AnalyticsData } from '../types/analytics';
import MetricCard from './MetricCard';
import WinRateChart from './WinRateChart';
import PLChart from './PLChart';
import RecentTrades from './RecentTrades';

interface DashboardProps {
  data: AnalyticsData;
}

const Dashboard = ({ data }: DashboardProps) => {
  const formatCurrency = (amount: number | null | undefined) => {
    if (amount === null || amount === undefined) return '$0.00';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatPercentage = (value: number | null | undefined) => {
    if (value === null || value === undefined) return '0.00%';
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const formatNumber = (
    value: number | null | undefined,
    decimals: number = 2
  ) => {
    if (value === null || value === undefined) return '0.00';
    return value.toFixed(decimals);
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-white shadow-sm border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='text-2xl font-bold text-gray-900'>
                Trading Analytics Dashboard
              </h1>
              <p className='text-gray-600 mt-1'>
                Performance metrics and insights
              </p>
            </div>
            <div className='flex items-center space-x-2'>
              <div className='w-3 h-3 bg-success-500 rounded-full'></div>
              <span className='text-sm text-gray-600'>Live Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {/* Key Metrics Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          <MetricCard
            title='Win Rate'
            value={`${formatNumber(data.winRate, 1)}%`}
            subtitle={`${data.winningTrades || 0} of ${data.totalTrades || 0} trades`}
            color={(data.winRate || 0) >= 50 ? 'positive' : 'negative'}
            icon={<Target className='w-6 h-6' />}
            tooltip='Percentage of profitable trades'
          />

          <MetricCard
            title='Profit Factor'
            value={formatNumber(data.profitFactor, 2)}
            subtitle={
              (data.profitFactor || 0) > 1 ? 'Profitable' : 'Loss-making'
            }
            color={(data.profitFactor || 0) > 1 ? 'positive' : 'negative'}
            icon={<BarChart3 className='w-6 h-6' />}
            tooltip='Ratio of gross profits to gross losses'
          />

          <MetricCard
            title='Average Return'
            value={formatPercentage(data.averageReturn)}
            subtitle='Per trade'
            color={(data.averageReturn || 0) >= 0 ? 'positive' : 'negative'}
            icon={<TrendingUp className='w-6 h-6' />}
            tooltip='Average percentage return per trade'
          />

          <MetricCard
            title='Total P&L'
            value={formatCurrency(data.totalPnL)}
            subtitle={formatPercentage(data.totalPnLPercentage)}
            color={(data.totalPnL || 0) >= 0 ? 'positive' : 'negative'}
            icon={<DollarSign className='w-6 h-6' />}
            tooltip='Total profit or loss'
          />
        </div>

        {/* Secondary Metrics Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          <MetricCard
            title='Max Drawdown'
            value={`${formatNumber(data.maxDrawdown, 1)}%`}
            subtitle='Peak to trough'
            color={
              (data.maxDrawdown || 0) <= 10
                ? 'positive'
                : (data.maxDrawdown || 0) <= 20
                  ? 'neutral'
                  : 'negative'
            }
            icon={<TrendingDown className='w-6 h-6' />}
            tooltip='Largest percentage drop from peak to trough'
          />

          <MetricCard
            title='Sharpe Ratio'
            value={formatNumber(data.sharpeRatio, 2)}
            subtitle={
              (data.sharpeRatio || 0) > 1
                ? 'Good'
                : (data.sharpeRatio || 0) > 0
                  ? 'Fair'
                  : 'Poor'
            }
            color={
              (data.sharpeRatio || 0) > 1
                ? 'positive'
                : (data.sharpeRatio || 0) > 0
                  ? 'neutral'
                  : 'negative'
            }
            icon={<Activity className='w-6 h-6' />}
            tooltip='Risk-adjusted return performance'
          />

          <MetricCard
            title='Win Streak'
            value={data.longestWinStreak || 0}
            subtitle='Best consecutive wins'
            color='positive'
            icon={<Award className='w-6 h-6' />}
            tooltip='Maximum consecutive profitable trades'
          />

          <MetricCard
            title='Loss Streak'
            value={data.longestLossStreak || 0}
            subtitle='Worst consecutive losses'
            color='negative'
            icon={<AlertTriangle className='w-6 h-6' />}
            tooltip='Maximum consecutive losing trades'
          />
        </div>

        {/* Charts Section */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8'>
          <WinRateChart
            winRate={data.winRate || 0}
            totalTrades={data.totalTrades || 0}
          />
          <PLChart data={data} />
        </div>

        {/* Recent Trades */}
        <RecentTrades trades={data.recentTrades || []} />
      </div>
    </div>
  );
};

export default Dashboard;
