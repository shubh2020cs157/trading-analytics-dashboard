import React from 'react';
import { Trade } from '../types/analytics';
import { ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';

interface RecentTradesProps {
  trades: Trade[];
}

const RecentTrades = ({ trades }: RecentTradesProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
      <h3 className='text-lg font-semibold text-gray-900 mb-4'>
        Recent 10 Trades
      </h3>
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Symbol
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Side
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Entry
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Exit
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                P&L
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Date
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {trades.map(trade => (
              <tr key={trade.id} className='hover:bg-gray-50'>
                <td className='px-4 py-3 whitespace-nowrap'>
                  <div className='text-sm font-medium text-gray-900'>
                    {trade.symbol}
                  </div>
                </td>
                <td className='px-4 py-3 whitespace-nowrap'>
                  <span
                    className={`badge ${
                      trade.side === 'long' ? 'badge-success' : 'badge-danger'
                    }`}
                  >
                    {trade.side === 'long' ? (
                      <ArrowUpRight className='w-3 h-3 mr-1' />
                    ) : (
                      <ArrowDownRight className='w-3 h-3 mr-1' />
                    )}
                    {trade.side.toUpperCase()}
                  </span>
                </td>
                <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>
                  {formatCurrency(trade.entryPrice)}
                </td>
                <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>
                  {formatCurrency(trade.exitPrice)}
                </td>
                <td className='px-4 py-3 whitespace-nowrap'>
                  <div className='flex flex-col'>
                    <span
                      className={`text-sm font-medium ${
                        trade.pnl >= 0 ? 'text-success-600' : 'text-danger-600'
                      }`}
                    >
                      {formatCurrency(trade.pnl)}
                    </span>
                    <span
                      className={`text-xs ${
                        trade.pnlPercentage >= 0
                          ? 'text-success-500'
                          : 'text-danger-500'
                      }`}
                    >
                      {trade.pnlPercentage >= 0 ? '+' : ''}
                      {trade.pnlPercentage.toFixed(2)}%
                    </span>
                  </div>
                </td>
                <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-500'>
                  <div className='flex items-center'>
                    <Calendar className='w-3 h-3 mr-1' />
                    {formatDate(trade.exitTime)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTrades;
