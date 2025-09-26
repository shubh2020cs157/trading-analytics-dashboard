import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

interface WinRateChartProps {
  winRate: number;
  totalTrades: number;
}

const WinRateChart = ({ winRate, totalTrades }: WinRateChartProps) => {
  const data = [
    {
      name: 'Winning Trades',
      value: winRate,
      count: Math.round((winRate / 100) * totalTrades),
    },
    {
      name: 'Losing Trades',
      value: 100 - winRate,
      count: Math.round(((100 - winRate) / 100) * totalTrades),
    },
  ];

  const COLORS = ['#22c55e', '#ef4444'];

  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{
      payload: { name: string; value: number; count: number };
    }>;
  }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className='bg-white p-3 border border-gray-200 rounded-lg shadow-lg'>
          <p className='font-medium'>{data.name}</p>
          <p className='text-sm text-gray-600'>
            {data.value.toFixed(1)}% ({data.count} trades)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
      <h3 className='text-lg font-semibold text-gray-900 mb-4'>
        Win Rate Distribution
      </h3>
      <div className='h-64'>
        <ResponsiveContainer width='100%' height='100%'>
          <PieChart>
            <Pie
              data={data}
              cx='50%'
              cy='50%'
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey='value'
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign='bottom'
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color }}>
                  {value}: {data.find(d => d.name === value)?.value.toFixed(1)}%
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WinRateChart;
